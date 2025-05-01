using OSIsoft.AF.Search;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace EventMonApi.Models.Common
{
    public class ElementDto
    {
        public Guid Id { get; set; }
        public string Name { get; set; }
        
        public string Template { get; set; }
    }
}