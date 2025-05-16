using EventMonApi.Models;
using EventMonApi.Models.LabData;
using EventMonApi.Services;
using EventMonApi.Tools;
using EventMonApi.Tools.ErrorHandling;
using OSIsoft.AF;
using OSIsoft.AF.Time;
using System;
using System.Collections;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;

namespace EventMonApi.Controllers
{
    [BizopsAuthorize("LabData", "SuperUser")]

    public class LabDataController : ApiController
    {
        private PISystem PISystem;
        private AFDatabase AFDB;
        private IAFData afData;
        public LabDataController()
        {
            // Get the PISystem once and share within the application.
            if (PISystem == null)
                PISystem = new PISystems()[AppConfigHelper.PISystem];
            try
            {
                AFDB = PISystem.Databases[AppConfigHelper.AFDatabase];
                afData = new AFData();
            }
            catch (Exception e)
            {

                throw e;
            }

        }

        [HttpGet]
        [Route("api/labdata/shapes", Name = "GetLabDataShapes")]
        public IHttpActionResult GetLabDataShapes(string query)
        {
            try
            {
                var res = afData.GetDataShapes<LabDataShape>(query, AFDB).ToDto();

                return Ok(ServiceResult<IEnumerable<LabDataShapeDto>>.Success(res));
            }
            catch (Exception ex)
            {
                return Content(HttpStatusCode.InternalServerError, ServiceResult<string>.Failure(ex.Message));
            }
        }

        [HttpGet]
        [Route("api/labdata/criterias", Name = "GetLabDataCriterias")]
        public IHttpActionResult GetLabDataCriterias(string query)
        {
            try
            {
                
                var res = afData.GetLabDataCriteriaTable("AnalysesLab", query, AFDB);

                return Ok(ServiceResult<LabDataCriteriaTable>.Success(res));
            }
            catch (Exception ex)
            {
                return Content(HttpStatusCode.InternalServerError, ServiceResult<string>.Failure(ex.Message));
            }
        }


        [HttpGet]
        [Route("api/labdata/entries", Name = "GetLabEntries")]
        public IHttpActionResult GetSavedEntries(string startTime, string endTime, string element, string template)
        {
            //etLabDataEntries(LabDataEntryQuery query, AFDatabase afDb)
           // return afData.GetLabDataEntries(query, AFDB);
            try
            {
                var query = new LabDataEntryQuery {                     
                    StartTime = startTime, EndTime = endTime, Element = element, Template = template
                };
                var res = afData.GetLabDataEntries(query, AFDB).ToList();

                return Ok(ServiceResult<IEnumerable<LabDataEntryDto>>.Success(res));
            }
            catch (Exception ex)
            {
                return Content(HttpStatusCode.InternalServerError, ServiceResult<string>.Failure(ex.Message));
            }
        }

        [HttpGet]
        [Route("api/labdata/entry", Name = "GetLabEntry")]
        public IHttpActionResult GetEntry(string query)
        {
           // return afData.GetLabDataEntry(query, AFDB);
            try
            {
                var res = afData.GetLabDataEntry(query, AFDB);

                return Ok(ServiceResult<LabDataEntryDto>.Success(res));
            }
            catch (Exception ex)
            {
                return Content(HttpStatusCode.InternalServerError, ServiceResult<string>.Failure(ex.Message));
            }
        }


        [HttpPost]
        [Route("api/labdata/entries", Name = "SaveLabEntries")]
        public IHttpActionResult SaveEntries([FromBody] IEnumerable<LabDataEntryDto> entries)
        {
           
            try
            {
                var newitems = entries.Where(x => x.EventFrame.Id == Guid.Empty);
                if(!newitems.Any())
                {
                    return Ok(ServiceResult<bool>.Success(true));
                }
                var res = afData.StoreLabData(newitems, AFDB);

                return Ok(ServiceResult<bool>.Success(res));
            }
            catch (Exception ex)
            {
                return Content(HttpStatusCode.InternalServerError, ServiceResult<string>.Failure(ex.Message));
            }
        }
    }
}
