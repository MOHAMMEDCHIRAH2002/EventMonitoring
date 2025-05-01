using OSIsoft.AF.Search;
using OSIsoft.AF.Time;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace EventMonApi.Models
{
    public class EventFrameModel
    {
        public Guid ID;
        // Property mapped using default name.
        public string Name { get; set; }

        public string Template { get; set; }

        public string Element { get; set; }
        public Guid ElementId { get; set; }

        //[AFSearch.ObjectField("IsAcknowledged")]
        public bool IsAcknowledged { get; set; }
        // Field mapped using 'ObjectField' attribute.
        //[AFSearch.ObjectField("Duration")]
        public AFTimeSpan Duration;
        // Property mapped using 'ObjectField' attribute.
        //[AFSearch.ObjectField("StartTime")]
        public AFTime StartTime { get; set; }
        // Property mapped using 'ObjectField' attribute.
       // [AFSearch.ObjectField("EndTime")]
        public AFTime EndTime { get; set; }
    }
}