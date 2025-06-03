using System;
using System.Collections.Generic;
using System.Linq;
using System.Security.Permissions;
using System.Web;

namespace EventMonApi.Models
{
    public class AFValueDto
    {
        public string Attribute { get; set; }
        public object Value { get; set; }
        public string Type { get; set; }
        public string TimeStamp { get; set; }

        public string Id { get; set; }

        public string Uom { get; set; }

        public string EnumKey { get; set; }

        public bool IsSet { get; set; } = false;
    }
}