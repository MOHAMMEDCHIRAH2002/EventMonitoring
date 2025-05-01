using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace EventMonApi.Tools.ErrorHandling
{
    public class ServiceResult<T>
    {
        public T Value { get; }
        public string Error { get; }
        public bool IsSuccess { get; }

        //protected ServiceResult(T value, Exception error, bool isSuccess)
        //{
        //    Value = value;
        //    Error = error?.Message;
        //    IsSuccess = isSuccess;
        //}

        protected ServiceResult(T value, string errorMessage, bool isSuccess)
        {
            Value = value;
            Error = errorMessage;
            IsSuccess = isSuccess;
        }

        public static ServiceResult<T> Success(T value) => new ServiceResult<T>(value, null, true);        
        public static ServiceResult<T> Failure(string error) => new ServiceResult<T>(default, error, false);
    }
}