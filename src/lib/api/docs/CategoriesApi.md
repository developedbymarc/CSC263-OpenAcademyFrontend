# CategoriesApi

All URIs are relative to *https://localhost:7034*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**categoriesCategoryIdPut**](CategoriesApi.md#categoriescategoryidput) | **PUT** /Categories/{categoryId} |  |
| [**categoriesGet**](CategoriesApi.md#categoriesget) | **GET** /Categories |  |
| [**categoriesPost**](CategoriesApi.md#categoriespost) | **POST** /Categories |  |



## categoriesCategoryIdPut

> ApiResponseOfCategoryDto categoriesCategoryIdPut(categoryId, updateCategoryRequest)



### Example

```ts
import {
  Configuration,
  CategoriesApi,
} from '';
import type { CategoriesCategoryIdPutRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new CategoriesApi();

  const body = {
    // number
    categoryId: 56,
    // UpdateCategoryRequest
    updateCategoryRequest: ...,
  } satisfies CategoriesCategoryIdPutRequest;

  try {
    const data = await api.categoriesCategoryIdPut(body);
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
| **categoryId** | `number` |  | [Defaults to `undefined`] |
| **updateCategoryRequest** | [UpdateCategoryRequest](UpdateCategoryRequest.md) |  | |

### Return type

[**ApiResponseOfCategoryDto**](ApiResponseOfCategoryDto.md)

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


## categoriesGet

> ApiResponseOfIReadOnlyListOfCategoryDto categoriesGet(search)



### Example

```ts
import {
  Configuration,
  CategoriesApi,
} from '';
import type { CategoriesGetRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new CategoriesApi();

  const body = {
    // string (optional)
    search: search_example,
  } satisfies CategoriesGetRequest;

  try {
    const data = await api.categoriesGet(body);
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
| **search** | `string` |  | [Optional] [Defaults to `undefined`] |

### Return type

[**ApiResponseOfIReadOnlyListOfCategoryDto**](ApiResponseOfIReadOnlyListOfCategoryDto.md)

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


## categoriesPost

> ApiResponseOfCategoryDto categoriesPost(createCategoryRequest)



### Example

```ts
import {
  Configuration,
  CategoriesApi,
} from '';
import type { CategoriesPostRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new CategoriesApi();

  const body = {
    // CreateCategoryRequest
    createCategoryRequest: ...,
  } satisfies CategoriesPostRequest;

  try {
    const data = await api.categoriesPost(body);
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
| **createCategoryRequest** | [CreateCategoryRequest](CreateCategoryRequest.md) |  | |

### Return type

[**ApiResponseOfCategoryDto**](ApiResponseOfCategoryDto.md)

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

