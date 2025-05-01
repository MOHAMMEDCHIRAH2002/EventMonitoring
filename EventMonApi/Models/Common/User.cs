using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace EventMonApi.Models.Common
{
    public class User
    {
        public string Username { get; set; }
       // public string Password { get; set; } // Usually not included in tokens for security reasons
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Email { get; set; }
        public string Token { get; set; }
    }
}