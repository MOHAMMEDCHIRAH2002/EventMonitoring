using EventMonApi.Models.DataAnalytics;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace EventMonApi.Services
{
    public interface IDataAnalytics
    {

        SimpleDataSet GetAvailability(string equipementName, string equipmentType, string starttime, string endtime, string intervale);
        SimpleDataSet GetMTBF(string equipementName, string equipmentId, string equipmentType, string starttime, string endtime, string intervale);

        IEnumerable<SimpleDataSet> GetEventsCauseDistribution(string equipementName, string equipmentType, string starttime, string endtime);
        SimpleDataSet GetEventsCauseFrequency(string equipementName, string equipmentId, string equipmentType, string starttime, string endtime);

    }
}