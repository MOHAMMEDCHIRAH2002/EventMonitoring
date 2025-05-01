using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace EventMonApi.Models.DataAnalytics
{
    public class DataSet
    {
        public string Name { get; set; }
        public string Uom { get; set; }

        public string Description { get; set; }

        public ICollection<TimedValue> Values { get; set; }
    }
}