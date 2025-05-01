using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace EventMonApi.Models.DataAnalytics
{
    public class TimedValue
    {
        public DateTime Timestamp { get; set; }
        public object Value { get; set; }
    }
}