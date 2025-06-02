using EventMonApi.Models;
using EventMonApi.Models.Common;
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
using System.Security.Claims;
using System.Security.Principal;
using System.Web.Http;


namespace EventMonApi.Controllers
{
    
    [BizopsAuthorize("EventData","SuperUser")]

    public class EventDataController : ApiController
    {

        private PISystem PISystem;
        private AFDatabase AFDB;
        private IAFData afData;
        public EventDataController()
        {
            // Get the PISystem once and share within the application.
            if (PISystem == null)
                PISystem = new PISystems()[AppConfigHelper.PISystem];
            try
            {
                AFDB = PISystem.Databases[AppConfigHelper.AFDatabase];
                AFDB.Refresh();
                afData = new Services.AFData();
            }
            catch (Exception e)
            {

                throw e;
            }

        }

        [HttpGet]
        [Route("api/equipments", Name = "GetEquipments")]
        public IHttpActionResult GetEquipments(string site = "")
        {
            try
            {
                var test = User;

                var claimsIdentity = User.Identity as ClaimsIdentity;
                

                using (var search = new AFElementSearch(AFDB, "FindEquipments", $@"Root:'{site}' Template:'Equipment'"))
                {

                    search.CacheTimeout = TimeSpan.FromMinutes(10);

                    var count = 0;
                    var foundDynItems = search.FindObjectFields<Equipment>();
                    //throw new NotImplementedException();
                    return Ok(ServiceResult<IEnumerable<Equipment>>.Success(foundDynItems));

                }
            }
            catch (Exception ex)
            {

                return Content(HttpStatusCode.InternalServerError, ServiceResult<string>.Failure(ex.Message));

            }
        }

        [HttpGet]
        [Route("api/events", Name = "GetStopEvents")]
        public IHttpActionResult GetStopEvents(string equipmentName, string equipmentType, string startTime, string endTime)
        {

            try
            {
                var query = $@"Template:'Arret {equipmentType}' Start:>='{startTime}' End:<='{endTime}' Element:{{Name:'{equipmentName}' Template:'{equipmentType}'}}";

                using (var search = new AFEventFrameSearch(AFDB, "FindEvents", AFEventFrameSearchMode.ForwardFromStartTime, new AFTime(startTime), query))
                {
                    search.CacheTimeout = TimeSpan.FromMinutes(10);

                    var count = 0;
                    var foundDynItems = search.FindObjectFields<StopEvent>();
                    var items = foundDynItems.ToDtos();
                    return Ok(ServiceResult<IEnumerable<StopEventDto>>.Success(items));
                }
            }
            catch (Exception ex)
            {

                return Content(HttpStatusCode.InternalServerError, ServiceResult<string>.Failure(ex.Message));

            }
        }

        [HttpGet]
        [Route("api/events/{eventId}", Name = "GetStopEvent")]
        public IHttpActionResult GetStopEvent(string eventId)
        {

            try
            {
                var query = $@"ID:'{eventId}'";

                using (var search = new AFEventFrameSearch(AFDB, "FindEvents", query))
                {
                    search.CacheTimeout = TimeSpan.FromMinutes(10);

                    var count = 0;
                    var evt = search.FindObjects().FirstOrDefault();


                    var foundDynItems = search.FindObjectFields<StopEvent>();
                    var item = foundDynItems.FirstOrDefault();
                    var itemDto = item.ToDto();
                    itemDto.Comment = evt.GetAnnotations().FirstOrDefault()?.Value?.ToString();
                    return Ok(ServiceResult<StopEventDto>.Success(itemDto));
                }
            }
            catch (Exception ex)
            {

                return Content(HttpStatusCode.InternalServerError, ServiceResult<string>.Failure(ex.Message));

            }
        }


        [HttpPost]
        [Route("api/events", Name = "SaveStopEvent")]
        public IHttpActionResult SaveStopEvent([FromBody] StopEventDto eventDto)
        {

            try
            {
                var startTime = new AFTime(eventDto.StartTime);
                var eventTemp = AFDB.ElementTemplates[eventDto.Template];
                var causeEnumSet = eventTemp.AttributeTemplates["Cause"].TypeQualifier as AFEnumerationSet;
                var typeEnumSet = eventTemp.AttributeTemplates["Type"].TypeQualifier as AFEnumerationSet;
                var categoryEnumSet = eventTemp.AttributeTemplates["Category"].TypeQualifier as AFEnumerationSet;

                AFEventFrame evFrame = new AFEventFrame(AFDB, $"{eventDto.Template} ({eventDto.Equipment}) {startTime}", eventTemp);
                evFrame.SetStartTime(startTime);
                evFrame.SetEndTime(new AFTime(eventDto.EndTime));
                evFrame.Attributes["Category"].SetValue(categoryEnumSet[$"{eventDto.Category}"], null);
                evFrame.Attributes["Type"].SetValue(typeEnumSet[$"{eventDto.Category}|{eventDto.Type}"], null);
                evFrame.Attributes["Cause"].SetValue(causeEnumSet[$"{eventDto.Type}|{eventDto.Cause}"], null);
                if (eventDto.Cause == "Autre")
                {
                    evFrame.Attributes["OtherCause"].SetValue(eventDto.OtherCause, null);
                    var _count = causeEnumSet.Count;
                    var _value = $"{eventDto.Type}|{eventDto.OtherCause}";                    
                    causeEnumSet.Add(_value, _count);   
                    evFrame.Attributes["Cause"].SetValue(causeEnumSet[_value], null);
                }

                //evFrame.Attributes["Cause"].SetValue(causeEnumSet[eventDto.Cause], null);
                evFrame.PrimaryReferencedElement = AFDB.Elements[eventDto.Equipment];
                evFrame.CheckIn();

                if (eventDto.IsAcknowledged)
                {
                    evFrame.Acknowledge();
                    var comment = new AFAnnotation(evFrame);
                    comment.Value = eventDto.Comment;
                    comment.Save();
                }
                eventDto.ID = evFrame.ID;

                eventDto.Duration = evFrame.Duration.ToString();

                return Ok(ServiceResult<StopEventDto>.Success(eventDto));
            }
            catch (Exception ex)
            {
                return Content(HttpStatusCode.InternalServerError, ServiceResult<string>.Failure(ex.Message));
            }
        }


        [HttpPost]
        [Route("api/events/{id}", Name = "UpdateStopEvent")]
        public IHttpActionResult UpdateStopEvent(string id, [FromBody] StopEventDto eventDto)
        {

            try
            {

                var evFrame = AFEventFrame.FindEventFrame(PISystem, eventDto.ID);
                if (evFrame == null)
                {
                    throw new Exception($"This eventframe {eventDto.ID} could not be found");
                }
                var startTime = new AFTime(eventDto.StartTime);
                var endtime = new AFTime(eventDto.EndTime);
                var eventTemp = AFDB.ElementTemplates[eventDto.Template];
                var causeEnumSet = eventTemp.AttributeTemplates["Cause"].TypeQualifier as AFEnumerationSet;
                var typeEnumSet = eventTemp.AttributeTemplates["Type"].TypeQualifier as AFEnumerationSet;
                var categoryEnumSet = eventTemp.AttributeTemplates["Category"].TypeQualifier as AFEnumerationSet;

                evFrame.SetStartTime(startTime);
                evFrame.SetEndTime(endtime);
                evFrame.Attributes["Category"].SetValue(categoryEnumSet[$"{eventDto.Category}"], null);
                evFrame.Attributes["Type"].SetValue(typeEnumSet[$"{eventDto.Category}|{eventDto.Type}"], null);
                evFrame.Attributes["Cause"].SetValue(causeEnumSet[$"{eventDto.Type}|{eventDto.Cause}"], null);
                if (eventDto.Cause == "Autre")
                {
                    evFrame.Attributes["OtherCause"].SetValue(eventDto.OtherCause, null);
                    var enumValueAdded = false;
                    while (!enumValueAdded)
                    {
                        
                            var _count = causeEnumSet.Count + 1;
                            if(causeEnumSet.Contains(_count))
                            {
                                continue;
                            }

                            var _value = $"{eventDto.Type}|{eventDto.OtherCause}";
                            if(causeEnumSet.Contains(_value)) {
                                break;
                            }
                            causeEnumSet.Add(_value, _count);
                            causeEnumSet.CheckIn();
                            evFrame.Attributes["Cause"].SetValue(causeEnumSet[_value], null);
                            enumValueAdded = true;                                                
                    
                    }
                    
                }

                //evFrame.Attributes["Cause"].SetValue(causeEnumSet[eventDto.Cause], null);
                //evFrame.PrimaryReferencedElement = AFDB.Elements[eventDto.Equipment];
                evFrame.CheckIn();

                if (eventDto.IsAcknowledged)
                {
                    evFrame.Acknowledge();
                    AFAnnotation comment;
                    var an = evFrame.GetAnnotations().FirstOrDefault();
                    if (an != null)
                    {
                        comment = an;
                    }
                    else
                    {
                        comment = new AFAnnotation(evFrame);
                    }
                    comment.Value = eventDto.Comment;
                    comment.Save();
                }

                return Ok(ServiceResult<StopEventDto>.Success(eventDto));

            }
            catch (Exception ex)
            {

                return Content(HttpStatusCode.InternalServerError, ServiceResult<string>.Failure(ex.Message));

            }

        }

        [HttpDelete]
        [Route("api/events/{id}", Name = "DeleteStopEvent")]
        public IHttpActionResult DeleteStopEvent(Guid id)
        {

            try
            {

                var evFrame = AFEventFrame.FindEventFrame(PISystem, id);
                if (evFrame == null)
                {
                    throw new Exception($"This eventframe {id} could not be found");
                }
                evFrame.Delete();
                // evFrame.CheckIn();
                AFDB.CheckIn();

                return Ok(ServiceResult<bool>.Success(true));

            }
            catch (Exception ex)
            {

                return Content(HttpStatusCode.InternalServerError, ServiceResult<string>.Failure(ex.Message));

            }

        }

        [HttpGet]
        [Route("api/causes", Name = "GetStopCauses")]
        public IHttpActionResult GetStopCauses(string equipmentType, string eventType)
        {

            try
            {
                var enumTest = AFDB.ElementTemplates[$"Arret {equipmentType}"].AttributeTemplates["Cause"].TypeQualifier as AFEnumerationSet;
                var causes = enumTest.Where(t => t.Parent != null && t.Parent.ShortName.ToLower() == eventType.ToLower())
                        .Select(e => new EnumDetails { ParentName = e.Parent.Name, Name = e.ShortName, EnumSet = e.EnumerationSet.Name });


                return Ok(ServiceResult<IEnumerable<EnumDetails>>.Success(causes));

            }
            catch (Exception ex)
            {
                return Content(HttpStatusCode.InternalServerError, ServiceResult<string>.Failure(ex.Message));

            }
        }

        [HttpGet]
        [Route("api/types", Name = "GetStopTypes")]
        public IHttpActionResult GetStopTypes(string equipmentType, string eventCategory)
        {

            try
            {
                var enumTest = AFDB.ElementTemplates[$"Arret {equipmentType}"].AttributeTemplates["Type"].TypeQualifier as AFEnumerationSet;
                var causes = enumTest.Where(t => t.Parent != null && t.Parent.ShortName.ToLower() == eventCategory.ToLower())
                        .Select(e => new EnumDetails { ParentName = e.Parent.Name, Name = e.ShortName, EnumSet = e.EnumerationSet.Name });


                return Ok(ServiceResult<IEnumerable<EnumDetails>>.Success(causes));

            }
            catch (Exception ex)
            {
                return Content(HttpStatusCode.InternalServerError, ServiceResult<string>.Failure(ex.Message));

            }
        }

        [HttpGet]
        [Route("api/typesnot", Name = "GetStopTypesnot")]
        public IHttpActionResult GetStopTypes2(string equipmentType)
        {
            try
            {

                var enumTest = AFDB.ElementTemplates[$"Arret {equipmentType}"].AttributeTemplates["Type"].TypeQualifier as AFEnumerationSet;
                var types = enumTest.Select(e => new EnumDetails { ParentName = e.Parent?.Name, Name = e.Name, EnumSet = e.EnumerationSet.Name });

                return Ok(ServiceResult<IEnumerable<EnumDetails>>.Success(types));

            }
            catch (Exception ex)
            {
                return Content(HttpStatusCode.InternalServerError, ServiceResult<string>.Failure(ex.Message));

            }
        }


        [HttpGet]
        [Route("api/categories", Name = "GetStopCategories")]
        public IHttpActionResult GetStopCategories(string equipmentType)
        {
            try
            {

                var enumTest = AFDB.ElementTemplates[$"Arret {equipmentType}"].AttributeTemplates["Category"].TypeQualifier as AFEnumerationSet;
                var types = enumTest.Select(e => new EnumDetails { ParentName = e.Parent?.Name, Name = e.Name, EnumSet = e.EnumerationSet.Name });

                return Ok(ServiceResult<IEnumerable<EnumDetails>>.Success(types));

            }
            catch (Exception ex)
            {
                return Content(HttpStatusCode.InternalServerError, ServiceResult<string>.Failure(ex.Message));

            }
        }

    }
}
