using EventMonApi.Models.Common;
using Microsoft.IdentityModel.Tokens;
using OSIsoft.AF;
using System;
using System.Collections.Generic;
using System.IdentityModel.Tokens.Jwt;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Security.Claims;
using System.Security.Principal;
using System.Text;
using System.Web.Http;
using System.DirectoryServices.AccountManagement;
using System.DirectoryServices;
using OSIsoft.AF.PI;

namespace EventMonApi.Controllers
{

    //[AllowAnonymous]
    [RoutePrefix("api/auth")]
    public class AuthController : ApiController
    {
        private const string SecretKey = "your-256-bit-secret-key-must-be-32-bytes-long";
        private readonly SymmetricSecurityKey _key = new SymmetricSecurityKey(Encoding.ASCII.GetBytes(SecretKey));
        private PISystem PISystem;

        public AuthController()
        {
            if (PISystem == null)
                PISystem = new PISystems().DefaultPISystem;
        }
    

        

        [HttpGet]
        [Route("token")]
        public IHttpActionResult GetToken()
        {
            if(Environment.UserInteractive)
            {
                var fakeresult = GetFakeUserDetails();
                return Ok(fakeresult);
            }
     

            var identity = User.Identity as WindowsIdentity;
            if (identity == null || !identity.IsAuthenticated)
            {
                return Unauthorized();
            }
            bool isLocalAccount = identity.User?.IsAccountSid() ?? false;
            var claimsId = User.Identity as ClaimsIdentity;
            if (isLocalAccount)
            {
               // claimsId.Name = claimsId.Name.Replace(Environment.MachineName, ".");
            }

            

            var afIdentities = AFSecurity.GetUserIdentities(PISystem, identity);
            var rolesName = afIdentities.Select(x =>  x.Name).ToArray();
            var hasany = UserIdentities.All.Intersect(rolesName);
            if(hasany.Count() <= 0)
            {
                return Unauthorized();
            }


            // Create JWT claims
            var claims = new[]
            {
                new Claim(ClaimTypes.Name, identity.Name),               
            };

            var roles = afIdentities.Select(x => new Claim(ClaimTypes.Role, x.Name)).ToArray();
            claims = claims.Concat(roles).ToArray();

            var creds = new SigningCredentials(_key, SecurityAlgorithms.HmacSha256);
            var token = new JwtSecurityToken(
                issuer: "EventMonApi",
                audience: "EventMonClient",
                claims: claims,
                expires: DateTime.UtcNow.AddHours(1),
                signingCredentials: creds
            );
            var token_ = new JwtSecurityTokenHandler().WriteToken(token);
            var result = GetUserDetails(identity);
            if(result != null)
            {
                result.Token = token_;
            }
            return Ok(result); 
        }
   
        private User GetUserDetails(WindowsIdentity identity)
        {
            if (identity != null)
            {
                // Get the user's SID
                SecurityIdentifier sid = identity.User;

                // Use PrincipalContext to connect to Active Directory
                using (PrincipalContext context = new PrincipalContext(ContextType.Domain))
                {
                    // Find the user by their SID
                    UserPrincipal user = UserPrincipal.FindByIdentity(context, IdentityType.Sid, sid.Value);
                    User result = new User();
                    if (user != null)
                    {
                        // Now you can access various AD properties
                        string displayName = user.DisplayName;
                        result.Email = user.EmailAddress;
                        result.FirstName = user.GivenName;
                        result.LastName = user.Surname;
                        result.Username = identity.Name;

                        // For additional properties not exposed directly by UserPrincipal
                        using (DirectoryEntry de = user.GetUnderlyingObject() as DirectoryEntry)
                        {
                            // Access any AD attribute by name
                            if (de.Properties.Contains("department"))
                            {
                                string department = de.Properties["department"].Value.ToString();
                            }

                            // Other common attributes
                            // string title = de.Properties["title"].Value.ToString();
                            // string company = de.Properties["company"].Value.ToString();
                            // string manager = de.Properties["manager"].Value.ToString();
                        }
                        return result;
                    }
                }
            }
            return null;
        }


        private string getFakeToken()
        {
            var claims = new[]
            {
                new Claim(ClaimTypes.Name, "Username"),
            };

            var roles = (new string[] { "SuperUser" }).Select(x => new Claim(ClaimTypes.Role, x)).ToArray();
            claims = claims.Concat(roles).ToArray();

            var creds = new SigningCredentials(_key, SecurityAlgorithms.HmacSha256);
            var token = new JwtSecurityToken(
                issuer: "EventMonApi",
                audience: "EventMonClient",
                claims: claims,
                expires: DateTime.UtcNow.AddHours(1),
                signingCredentials: creds
            );
            var token_ = new JwtSecurityTokenHandler().WriteToken(token);
            return token_;
        }

        private User GetFakeUserDetails()
        {
         
            User result = new User();
                   
            // Now you can access various AD properties
            string displayName = "FakeDisplayname";
            result.Email = "fake@gamil.com";
            result.FirstName = "fake";
            result.LastName = "fakesurename";
            result.Username = "identity";
            result.Token = getFakeToken();
                       
            return result;
     
        }

    }

}
