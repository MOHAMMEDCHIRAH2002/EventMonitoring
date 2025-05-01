using Microsoft.Ajax.Utilities;
using Newtonsoft.Json.Linq;
using OSIsoft.AF.Asset;
using OSIsoft.AF.EventFrame;
using OSIsoft.AF.Search;
using OSIsoft.AF.Time;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Security.Cryptography.X509Certificates;
using System.Web;

namespace EventMonApi.Models
{   
    
     public class StopEvent
    {
        // Field mapped using default name.
        public Guid ID;
        // Property mapped using default name.
        public string Name { get; set; }

        public string Template { get; set; }


        [AFSearch.ObjectField("Element")]
        public string Equipment { get; set; }

        [AFSearch.ObjectField("IsAcknowledged")]
        public bool IsAcknowledged { get; set; }
        // Field mapped using 'ObjectField' attribute.
        [AFSearch.ObjectField("Duration")]
        public AFTimeSpan Duration;
        // Property mapped using 'ObjectField' attribute.
        [AFSearch.ObjectField("StartTime")]
        public AFTime StartTime { get; set; }
        // Property mapped using 'ObjectField' attribute.
        [AFSearch.ObjectField("EndTime")]
        public AFTime EndTime { get; set; }
        // Attribute value mapped to property using 'ObjectField' attribute.
        [AFSearch.ObjectField("|Cause")]
        public AFValue Cause { get; set; }


        // Attribute value mapped to property using 'ObjectField' attribute.
        [AFSearch.ObjectField("|OtherCause")]
        public AFValue OtherCause { get; set; }

        // Attribute value mapped to property using 'ObjectField' attribute.
        [AFSearch.ObjectField("|Type")]
        public AFValue Type { get; set; }
        // Attribute value mapped to property using 'ObjectField' attribute.
        [AFSearch.ObjectField("|Category")]
        public AFValue Category { get; set; }
    }


    public class StopEventDto
    {
        // Field mapped using default name.
        public Guid ID;
        // Property mapped using default name.
        public string Name { get; set; }
        public string Template { get; set; }

        public string Equipment { get; set; }


        public bool IsAcknowledged { get; set; }

        public string Duration;

        public string StartTime { get; set; }

        public string EndTime { get; set; }

        public string Cause { get; set; }

        public string Type { get; set; }

        public string Category { get; set; }

        public string OtherCause { get; set; }
        public string Comment { get; set; }


    }
}