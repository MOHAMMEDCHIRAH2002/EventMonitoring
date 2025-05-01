using OSIsoft.AF.Search;
using OSIsoft.AF.Time;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace EventMonApi.Models
{
    public class EventFrameDto
    {
        public Guid Id;
        public string Name { get; set; }

        public string Template { get; set; }

        public string Element { get; set; }
        public Guid ElementId { get; set; }


        public bool IsAcknowledged { get; set; }
   
        public string Duration;

        public string StartTime { get; set; }

        public string EndTime { get; set; }
    }
}