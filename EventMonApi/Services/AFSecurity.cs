using OSIsoft.AF;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace EventMonApi.Services
{
    public class AFSecurity : IAFSecurity
    {
        private PISystem PISystem { get; set; }

        public AFSecurity(PISystem pISystem) {
            PISystem = pISystem;
        }
        public AFSecurity() { }
        public IEnumerable<string> GetUserIdentities(string userName)
        {
            //AFSecurityIdentities[]

                return null;
        }
    }
}