using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace EventMonApi.Models.DataAnalytics
{
    public class DynamicDataSet<T>
    {
        public string Name { get; set; }
        public string Uom { get; set; }

        public string Description { get; set; }

        public ICollection<T> Values { get; set; }
    }

    public class SimpleDataSet : DynamicDataSet<KeyValuePair<string, object>>
    {

    }
}