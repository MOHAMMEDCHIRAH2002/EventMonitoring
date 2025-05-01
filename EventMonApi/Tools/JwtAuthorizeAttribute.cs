using Microsoft.IdentityModel.Tokens;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.IdentityModel.Tokens.Jwt;
using System.Linq;
using System.Security.Claims;
using System.Text;
using System.Threading;
using System.Web;
using System.Web.Http;
using System.Web.Http.Controllers;

namespace EventMonApi.Tools
{
    public class JwtAuthorizeAttribute : AuthorizeAttribute
    {
        protected override bool IsAuthorized(HttpActionContext actionContext)
        {
            // 1. Check for JWT in Authorization header
            var authHeader = actionContext.Request.Headers.Authorization;
            if (authHeader?.Scheme != "Bearer" || string.IsNullOrEmpty(authHeader.Parameter))
                return false;

            var token = authHeader.Parameter;


            // 2. Validate JWT
            try
            {
                string SecretKey = "your-256-bit-secret-key-must-be-32-bytes-long";
                SymmetricSecurityKey _key = new SymmetricSecurityKey(Encoding.ASCII.GetBytes(SecretKey));
                var tokenHandler = new JwtSecurityTokenHandler();
                var validationParameters = new TokenValidationParameters
                {
                    ValidateIssuer = true,
                    ValidateAudience = true,
                    ValidateIssuerSigningKey = true,
                    ValidateLifetime = true,
                    ValidIssuer = "EventMonApi",
                    ValidAudience = "EventMonClient",
                    IssuerSigningKey = _key
                };

                // Throws if invalid
                SecurityToken validatedToken;
                var principal = tokenHandler.ValidateToken(token, validationParameters, out validatedToken);

                // 3. Set the current principal
                Thread.CurrentPrincipal = principal;
                if (HttpContext.Current != null)
                    HttpContext.Current.User = principal;               

                return true;
            }
            catch
            {
                return false;
            }
        }
    }
}