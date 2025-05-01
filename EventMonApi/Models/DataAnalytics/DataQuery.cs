using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace EventMonApi.Models.DataAnalytics
{
    public class DataQuery
    {
        public string EquipmentName { get; set; }
        public string EquipmentId { get; set; }
        public string EquipmentType { get; set; }
        public string StartTime { get; set; }
        public string EndTime { get; set; }

        public string Interval { get; set; }    
    }
}