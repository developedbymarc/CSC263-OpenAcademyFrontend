
# AdminUserListItemDto


## Properties

Name | Type
------------ | -------------
`userId` | string
`userName` | string
`email` | string
`firstName` | string
`lastName` | string
`status` | number
`createdAt` | Date
`statusUpdatedAt` | Date
`statusUpdatedReason` | string
`roles` | Array&lt;string&gt;
`ownedCourseCount` | [AdminCountDtoCount](AdminCountDtoCount.md)
`enrollmentCount` | [AdminCountDtoCount](AdminCountDtoCount.md)
`activeEnrollmentCount` | [AdminCountDtoCount](AdminCountDtoCount.md)
`openReportCount` | [AdminCountDtoCount](AdminCountDtoCount.md)

## Example

```typescript
import type { AdminUserListItemDto } from ''

// TODO: Update the object below with actual values
const example = {
  "userId": null,
  "userName": null,
  "email": null,
  "firstName": null,
  "lastName": null,
  "status": null,
  "createdAt": null,
  "statusUpdatedAt": null,
  "statusUpdatedReason": null,
  "roles": null,
  "ownedCourseCount": null,
  "enrollmentCount": null,
  "activeEnrollmentCount": null,
  "openReportCount": null,
} satisfies AdminUserListItemDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as AdminUserListItemDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


