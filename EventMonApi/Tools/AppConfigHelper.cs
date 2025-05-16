using System;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.Configuration;
using System.Linq;
using System.Web;

namespace EventMonApi.Tools
{
    public static class AppConfigHelper
    {
        private static readonly NameValueCollection AppSettings =
            (NameValueCollection)ConfigurationManager.GetSection("appSettings");

        public static string PISystem => AppSettings["PISystem"];
        public static string AFDatabase => AppSettings["AFDatabase"];        
    }
}