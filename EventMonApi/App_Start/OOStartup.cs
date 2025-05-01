//using System.Text;
//using System.Threading.Tasks;
//using Microsoft.Owin;
//using Microsoft.Owin.Security.Jwt;
//using Microsoft.Owin.Security;
//using Microsoft.IdentityModel.Tokens;
//using Owin;
//using System.Diagnostics;
//using Microsoft.Owin.Security.OAuth;
//using System.Configuration;
//using System.Web.Http;
//using Newtonsoft.Json.Serialization;
//using System.Web.Http.Cors;
//using Owin;
//using System.Web;
//using System.IO;
//using Microsoft.Owin.Extensions;

////[assembly: OwinStartup(typeof(EventMonApi.Startup))]

//namespace EventMonApi
//{
    
//    public class Startupo
//    {
//        public void Configuration(IAppBuilder app)
//        {
//            //app.UseWindowsAuthentication();
//            app.Use((context, next) => {
//                Debug.Write("server.DisableResponseBuffering");
//                return next();
//            });

//            ConfigureAuth(app);

//            // 2. Configure WebAPI
//            var config = new HttpConfiguration();

//            // Apply all your WebAPI configs
//            WebApiConfig.Register(config); // Routes, filters, etc.
//            config.SuppressDefaultHostAuthentication();
//            config.Filters.Add(new HostAuthenticationFilter("Bearer"));

//            // 3. Enable CORS if needed
//            //app.UseCors(CorsOptions.AllowAll);

//            // 4. Register WebAPI with OWIN pipeline
//            app.UseWebApi(config);

//            // 5. Any additional middleware
//            //app.Use((context, next) =>
//            //{
//            //    // Your custom middleware
//            //    return next();
//            //});
//        }

//        public void ConfigureWebApi(HttpConfiguration config)
//        {

//            //var json = GlobalConfiguration.Configuration.Formatters.JsonFormatter;
//            //json.UseDataContractJsonSerializer = true;
//            // Configuration et services de l'API Web
//            //config.Filters.Add(new BizopsAuthorizeAttribute());

//            config.Formatters.JsonFormatter.SerializerSettings.ContractResolver = new DefaultContractResolver { NamingStrategy = new CamelCaseNamingStrategy() };

//            // Itinéraires de l'API Web
//            var cors = new EnableCorsAttribute("http://localhost:4200",
//                 "Origin, Content-Type, Accept, Authorization", // Allowed Headers
//                 "GET, POST, PUT, DELETE, OPTIONS");
//            cors.SupportsCredentials = true; // Required for credentials (Windows Auth & JWT)
//            config.EnableCors(cors);
//            config.MapHttpAttributeRoutes();

//            config.Routes.MapHttpRoute(
//                name: "DefaultApi",
//                routeTemplate: "api/{controller}/{id}",
//                defaults: new { id = RouteParameter.Optional }
//            );
//        }
//        private void ConfigureAuth(IAppBuilder app)
//        {
//            var key = Encoding.UTF8.GetBytes("your-256-bit-secret-key-must-be-32-bytes-long");
//            app.UseJwtBearerAuthentication(new JwtBearerAuthenticationOptions
//            {
//                AuthenticationMode = AuthenticationMode.Active,
//                TokenValidationParameters = new TokenValidationParameters
//                {
//                    ValidateIssuer = true,
//                    ValidateAudience = true,
//                    ValidateIssuerSigningKey = true,
//                    ValidateLifetime = true,
//                    ValidIssuer = "EventMonApi",
//                    ValidAudience = "EventMonClient",
//                    IssuerSigningKey = new SymmetricSecurityKey(key)
//                },

//                Provider = new OAuthBearerAuthenticationProvider
//                {
//                    OnValidateIdentity = context =>
//                    {
//                        Debug.WriteLine($"Token Received: {context.Ticket.Identity}");
//                        return Task.FromResult(0);
//                    },
//                    OnRequestToken = context =>
//                    {
//                        Debug.WriteLine("JWT Token Requested.");
//                        return Task.FromResult(0);
//                    },
//                    OnApplyChallenge = context =>
//                    {
//                        Debug.WriteLine("JWT Challenge Applied.");
//                        return Task.FromResult(0);
//                    }
//                }
//            });
//        }
//    }
//}