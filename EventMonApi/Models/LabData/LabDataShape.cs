using EventMonApi.Models.Common;
using Newtonsoft.Json;
using OSIsoft.AF.Asset;
using OSIsoft.AF.Search;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace EventMonApi.Models.LabData
{
    public class LabDataShape : Element
    {
        // Attribute value mapped to property using 'ObjectField' attribute.
        [AFSearch.ObjectField("|EventFrameTemplate")]

        public AFValue EventFrameTemplate { get; set; }

    }

    public class LabDataShapeDto : ElementDto
    {
        // Attribute value mapped to property using 'ObjectField' attribute.

        public string EventFrameTemplate { get; set; }

    }


    public class LabDataCriteriaTable
    {

        public string[] Headers { get; set; }
        public List<string[]> Values { get; set; }

        public LabDataCriteriaTable(int headersLength) { 
            Headers = new string[headersLength];
            Values = new List<string[]>();
        
        }
    }
}