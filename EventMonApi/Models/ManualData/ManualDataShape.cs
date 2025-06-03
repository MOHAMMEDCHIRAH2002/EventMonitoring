using OSIsoft.AF.Search;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace EventMonApi.Models
{
    public class ManualDataShape
    {
        public Guid Id { get; set; }
        public string Name { get; set; }

        [AFSearch.ObjectField("Template")]
        public string Type { get; set; }

    }
}