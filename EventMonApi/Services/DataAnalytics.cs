using EventMonApi.Models;
using EventMonApi.Models.DataAnalytics;
using EventMonApi.Tools;
using EventMonApi.Tools.ErrorHandling;
using OSIsoft.AF;
using OSIsoft.AF.Data;
using OSIsoft.AF.Data.Aggregate;
using OSIsoft.AF.EventFrame;
using OSIsoft.AF.Search;
using OSIsoft.AF.Time;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Web;
using System.Xml.Linq;

namespace EventMonApi.Services
{
    public class DataAnalytics : IDataAnalytics
    {
        private PISystem PISystem;
        private AFDatabase AFDB;

        public DataAnalytics() {            
            if (PISystem == null)
                PISystem = new PISystems()[AppConfigHelper.PISystem];
            try
            {
                AFDB = PISystem.Databases[AppConfigHelper.AFDatabase];
                AFDB.Refresh();
            }
            catch (Exception e)
            {

                throw e;
            }
        }

        public DataAnalytics(PISystem pISystem, AFDatabase afdb)
        {

            if (PISystem == null)
                PISystem = pISystem;
            try
            {
                AFDB = afdb;
                AFDB.Refresh();
            }
            catch (Exception e)
            {

                throw e;
            }
        }

        public SimpleDataSet GetAvailability(string equipmentName, string equipmentType, string startTime, string endTime, string intervale)
        {

            try
            {
                var query = $@"Template:'Arret {equipmentType}' Start:>='{startTime}' End:<='{endTime}' Element:{{Name:'{equipmentName}' Template:'{equipmentType}'}}";

                using (var search = new AFEventFrameSearch(AFDB, "FindEvents", AFEventFrameSearchMode.ForwardFromStartTime, new AFTime(startTime), query))
                {
                    search.CacheTimeout = TimeSpan.FromMinutes(10);

                    var count = 0;
                    var foundDynItems = search.FindObjectFields<StopEvent>();



                    Dictionary<DateTime, double> monthlyDowntime = new Dictionary<DateTime, double>();

                    foreach (var ef in foundDynItems)
                    {
                        if (ef.StartTime == null || ef.EndTime == null) continue;

                        DateTime start = ef.StartTime;
                        DateTime end = ef.EndTime;

                        while (start < end)
                        {
                            // Get first day of the current month
                            DateTime firstOfMonth = new DateTime(start.Year, start.Month, 1);

                            // Get last day of the month
                            DateTime lastOfMonth = firstOfMonth.AddMonths(1).AddSeconds(-1);

                            // Determine downtime portion for this month
                            DateTime segmentEnd = (end < lastOfMonth) ? end : lastOfMonth;
                            double downtimeHours = (segmentEnd - start).TotalHours;

                            if (downtimeHours > 0)
                            {
                                if (!monthlyDowntime.ContainsKey(firstOfMonth))
                                    monthlyDowntime[firstOfMonth] = 0;

                                monthlyDowntime[firstOfMonth] += downtimeHours;
                            }

                            // Move to next month
                            start = lastOfMonth.AddSeconds(1);
                        }
                    }

                    SimpleDataSet result = new SimpleDataSet
                    {
                        Name = $"Monthly Availability for {equipmentName}",
                        Uom = "Percentage (%)",
                        Description = "Calculated monthly availability factor based on downtime events.",
                        Values = new List<KeyValuePair<string, object>>()
                    };

                    // Compute availability factor and add to result
                    foreach (var month in monthlyDowntime.Keys.OrderBy(m => m))
                    {
                        double downtimeHours = monthlyDowntime[month];
                        double totalHours = DateTime.DaysInMonth(month.Year, month.Month) * 24; // Total hours in month
                        double availabilityFactor = Math.Round(100*(totalHours - downtimeHours) / totalHours);

                        result.Values.Add(new KeyValuePair<string, object>(month.ToString("yyyy-MM"), availabilityFactor));
                    }

                    return result;

                }
            }
            catch (Exception ex)
            {
                return new SimpleDataSet();
            }

            
        }

        public IEnumerable<SimpleDataSet> GetEventsCauseDistribution(string equipementName, string equipmentType, string startTime, string endTime)
        {
            var durationDataSet = new SimpleDataSet
            {
                Name = $"{equipementName} Stop Durations",
                Uom = "Time", // Unit of measure for duration
                Description = $"Total duration of stops by cause for {equipementName} between {startTime} and {endTime}",
                Values = new List<KeyValuePair<string, object>>()
            };

            var countDataSet = new SimpleDataSet
            {
                Name = $"{equipementName} Stop Counts",
                Uom = "Count", // Unit of measure for counts
                Description = $"Number of stops by cause for {equipementName} between {startTime} and {endTime}",
                Values = new List<KeyValuePair<string, object>>()
            };

            var query = $@"Template:'Arret {equipmentType}' Start:>='{startTime}' End:<='{endTime}' Element:{{Name:'{equipementName}'}}";
            // query.Dump(); // Commented out assuming you don't need this in the final version

            using (var eventSearch = new AFEventFrameSearch(AFDB, "FindEvents", AFEventFrameSearchMode.ForwardFromStartTime, new AFTime(startTime), query))
            {
                eventSearch.CacheTimeout = TimeSpan.FromMinutes(10);
                AFGroupedResult<object> groupedSummary = eventSearch.GroupedSummary("|Type", "Duration", AFSummaryTypes.Total | AFSummaryTypes.Count);

                foreach (var group in groupedSummary.GroupedResults)
                {
                    string cause = group.Key.ToString();
                    var totalDuration = Math.Round(((AFTimeSpan)group.Value[AFSummaryTypes.Total].Value).ToTimeSpan().TotalHours);
                    object count = Convert.ToInt32(group.Value[AFSummaryTypes.Count].Value);

                    // Add data to the duration dataset
                    durationDataSet.Values.Add(new KeyValuePair<string, object>(cause, totalDuration));

                    // Add data to the count dataset
                    countDataSet.Values.Add(new KeyValuePair<string, object>(cause, count));
                }
            }

            return new List<SimpleDataSet> { durationDataSet, countDataSet };
        }

        public SimpleDataSet GetEventsCauseFrequency(string equipementName, string equipmentId, string equipmentType, string starttime, string endtime)
        {
            throw new NotImplementedException();
        }



        public SimpleDataSet GetMTBF(string equipementName, string equipmentId, string equipmentType, string starttime, string endtime, string intervale)
        {
            throw new NotImplementedException();
        }
    }
}