using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace EventMonApi.Services
{
    internal interface IAFSecurity
    {
        IEnumerable<string> GetUserIdentities(string userName);
    }
}
