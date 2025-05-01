using OSIsoft.AF.Search;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace EventMonApi.Models.Common
{
    public class Element
    {
        public Guid Id { get; set; }
        public string Name { get; set; }

        [AFSearch.ObjectField("Template")]
        public string Template { get; set; }
        
    }
}