using EventMonApi.Models;
using EventMonApi.Models.Common;
using EventMonApi.Models.DataAnalytics;
using EventMonApi.Services;
using EventMonApi.Tools;
using EventMonApi.Tools.ErrorHandling;
using Microsoft.Ajax.Utilities;
using OSIsoft.AF;
using OSIsoft.AF.Asset;
using OSIsoft.AF.Data;
using OSIsoft.AF.EventFrame;
using OSIsoft.AF.Search;
using OSIsoft.AF.Time;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web;
using System.Web.Http;
using System.Web.Http.Cors;

namespace EventMonApi.Controllers
{
    //[BizopsAuthorize(UserRole.Admin)]
    //[EnableCors(origins: "http://localhost:4200", headers: "*", methods: "*")]
    public class DashboardController : ApiController
    {

        private PISystem PISystem;
        private AFDatabase AFDB;
        private IDataAnalytics afData;
        public DashboardController()
        {
            // Get the PISystem once and share within the application.
            if (PISystem == null)
                PISystem = new PISystems()[AppConfigHelper.PISystem];
            try
            {
                AFDB = PISystem.Databases[AppConfigHelper.AFDatabase];
                AFDB.Refresh();
                afData = new Services.DataAnalytics(PISystem, AFDB);
            }
            catch (Exception e)
            {

                throw e;
            }

        }

        [HttpGet]
        [Route("api/analytics/availability", Name = "GetAvailability")]
        public IHttpActionResult GetAvailability(string equipmentName, string equipmentType, string startTime, string endTime)
        {

            try
            {
                    var items = afData.GetAvailability(equipmentName, equipmentType, startTime, endTime,  "");
                    return Ok(ServiceResult<SimpleDataSet>.Success(items));
                
            }
            catch (Exception ex)
            {

                return Content(HttpStatusCode.InternalServerError, ServiceResult<string>.Failure(ex.Message));

            }
        }


        [HttpGet]
        [Route("api/analytics/pareto", Name = "GetEventDistribution")]
        public IHttpActionResult GetEventDistribution(string equipmentName, string equipmentType, string startTime, string endTime)
        {

            try
            {
                var items = afData.GetEventsCauseDistribution(equipmentName, equipmentType, startTime, endTime);
                return Ok(ServiceResult<IEnumerable<SimpleDataSet>>.Success(items));

            }
            catch (Exception ex)
            {

                return Content(HttpStatusCode.InternalServerError, ServiceResult<string>.Failure(ex.Message));

            }
        }
    }
}
