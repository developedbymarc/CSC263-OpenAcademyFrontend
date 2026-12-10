# QuizAttemptsApi

All URIs are relative to *https://localhost:7034*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**coursesCourseIdModulesModuleIdQuizzesQuizIdAttemptsMeGet**](QuizAttemptsApi.md#coursescourseidmodulesmoduleidquizzesquizidattemptsmeget) | **GET** /Courses/{courseId}/Modules/{moduleId}/Quizzes/{quizId}/attempts/me |  |
| [**coursesCourseIdModulesModuleIdQuizzesQuizIdAttemptsPost**](QuizAttemptsApi.md#coursescourseidmodulesmoduleidquizzesquizidattemptspost) | **POST** /Courses/{courseId}/Modules/{moduleId}/Quizzes/{quizId}/attempts |  |
| [**coursesCourseIdModulesModuleIdQuizzesQuizIdGet**](QuizAttemptsApi.md#coursescourseidmodulesmoduleidquizzesquizidget) | **GET** /Courses/{courseId}/Modules/{moduleId}/Quizzes/{quizId} |  |



## coursesCourseIdModulesModuleIdQuizzesQuizIdAttemptsMeGet

> ApiResponseOfIReadOnlyListOfQuizAttemptDto coursesCourseIdModulesModuleIdQuizzesQuizIdAttemptsMeGet(courseId, moduleId, quizId)



### Example

```ts
import {
  Configuration,
  QuizAttemptsApi,
} from '';
import type { CoursesCourseIdModulesModuleIdQuizzesQuizIdAttemptsMeGetRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new QuizAttemptsApi();

  const body = {
    // string
    courseId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string
    moduleId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string
    quizId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies CoursesCourseIdModulesModuleIdQuizzesQuizIdAttemptsMeGetRequest;

  try {
    const data = await api.coursesCourseIdModulesModuleIdQuizzesQuizIdAttemptsMeGet(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **courseId** | `string` |  | [Defaults to `undefined`] |
| **moduleId** | `string` |  | [Defaults to `undefined`] |
| **quizId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**ApiResponseOfIReadOnlyListOfQuizAttemptDto**](ApiResponseOfIReadOnlyListOfQuizAttemptDto.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `text/plain`, `application/json`, `text/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## coursesCourseIdModulesModuleIdQuizzesQuizIdAttemptsPost

> ApiResponseOfQuizAttemptDto coursesCourseIdModulesModuleIdQuizzesQuizIdAttemptsPost(courseId, moduleId, quizId, submitQuizRequest)



### Example

```ts
import {
  Configuration,
  QuizAttemptsApi,
} from '';
import type { CoursesCourseIdModulesModuleIdQuizzesQuizIdAttemptsPostRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new QuizAttemptsApi();

  const body = {
    // string
    courseId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string
    moduleId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string
    quizId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // SubmitQuizRequest
    submitQuizRequest: ...,
  } satisfies CoursesCourseIdModulesModuleIdQuizzesQuizIdAttemptsPostRequest;

  try {
    const data = await api.coursesCourseIdModulesModuleIdQuizzesQuizIdAttemptsPost(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **courseId** | `string` |  | [Defaults to `undefined`] |
| **moduleId** | `string` |  | [Defaults to `undefined`] |
| **quizId** | `string` |  | [Defaults to `undefined`] |
| **submitQuizRequest** | [SubmitQuizRequest](SubmitQuizRequest.md) |  | |

### Return type

[**ApiResponseOfQuizAttemptDto**](ApiResponseOfQuizAttemptDto.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: `application/json`, `text/json`, `application/*+json`
- **Accept**: `text/plain`, `application/json`, `text/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## coursesCourseIdModulesModuleIdQuizzesQuizIdGet

> ApiResponseOfQuizDto coursesCourseIdModulesModuleIdQuizzesQuizIdGet(courseId, moduleId, quizId)



### Example

```ts
import {
  Configuration,
  QuizAttemptsApi,
} from '';
import type { CoursesCourseIdModulesModuleIdQuizzesQuizIdGetRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new QuizAttemptsApi();

  const body = {
    // string
    courseId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string
    moduleId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string
    quizId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies CoursesCourseIdModulesModuleIdQuizzesQuizIdGetRequest;

  try {
    const data = await api.coursesCourseIdModulesModuleIdQuizzesQuizIdGet(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **courseId** | `string` |  | [Defaults to `undefined`] |
| **moduleId** | `string` |  | [Defaults to `undefined`] |
| **quizId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**ApiResponseOfQuizDto**](ApiResponseOfQuizDto.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `text/plain`, `application/json`, `text/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

