using EventMonApi.Models.Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Http;
using System.Web.Http.Controllers;


namespace EventMonApi.Tools
{
    public class BizopsAuthorizeAttribute : JwtAuthorizeAttribute
    {
        private readonly string[] _allowedRoles;

        public BizopsAuthorizeAttribute(params string[] roles)
        {
            _allowedRoles = roles;
        }

        protected override bool IsAuthorized(HttpActionContext actionContext)
        {
            // Existing JWT validation
            if (!base.IsAuthorized(actionContext))
                return false;

            // No roles specified = allow any authenticated user
            if (_allowedRoles == null || _allowedRoles.Length == 0)
                return true;

            // Check if user has any of the required roles
            var principal = actionContext.RequestContext.Principal;
            return _allowedRoles.Any(role => principal.IsInRole(role));
        }
    }
}