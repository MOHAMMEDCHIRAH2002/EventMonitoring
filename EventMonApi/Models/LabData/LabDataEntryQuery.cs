using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace EventMonApi.Models.LabData
{
    public class LabDataEntryQuery
    {
        public string Element { get; set; }
        public string Template { get; set; }
        public string StartTime { get; set; }
        public string EndTime { get; set; }
    }
}