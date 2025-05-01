using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace EventMonApi.Models
{
    public class EventType
    {
        public string ParentName { get; set; }
        public string Name { get; set; }
        public string EnumSet { get; set; }

        public IEnumerable<EventCause> Causes { get; set; }
    }
}