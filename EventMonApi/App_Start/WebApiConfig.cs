using EventMonApi.Tools;
using Newtonsoft.Json.Serialization;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web.Http;
using System.Web.Http.Cors;

namespace EventMonApi
{
    public static class WebApiConfig
    {
        public static void Register(HttpConfiguration config)
        {

            //var json = GlobalConfiguration.Configuration.Formatters.JsonFormatter;
            //json.UseDataContractJsonSerializer = true;
            // Configuration et services de l'API Web
            //config.Filters.Add(new BizopsAuthorizeAttribute());

            config.Formatters.JsonFormatter.SerializerSettings.ContractResolver = new DefaultContractResolver { NamingStrategy = new CamelCaseNamingStrategy() };

            // Itinéraires de l'API Web
            var cors = new EnableCorsAttribute("http://localhost:4200",
                 "Origin, Content-Type, Accept, Authorization", // Allowed Headers
                 "GET, POST, PUT, DELETE, OPTIONS");
            cors.SupportsCredentials = true; // Required for credentials (Windows Auth & JWT)
            config.EnableCors(cors);
            config.MapHttpAttributeRoutes();
            //config.SuppressDefaultHostAuthentication();
            //config.Filters.Add(new HostAuthenticationFilter("Bearer"));

            config.Routes.MapHttpRoute(
                name: "DefaultApi",
                routeTemplate: "api/{controller}/{id}",
                defaults: new { id = RouteParameter.Optional }
            );
        }
    }
}
