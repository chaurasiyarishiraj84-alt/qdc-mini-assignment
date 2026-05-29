# Assignment Answers

## 1.

The current `orders.service.ts` code has some issues. The `ORDERS` array is stored in memory. When the server restarts all the data is lost. Also it is not safe for multiple users to access and change the data at the time. For a system like QDC with many orders and users I would use a proper database like PostgreSQL with TypeORM or Prisma. This is because orders, garments and statuses are all related which makes PostgreSQL a good fit. The `OrdersService` would not directly change the `ORDERS` array. Instead it would talk to a database layer that handles getting and saving data. This way business logic stays in the service and data access is separate. I would also add indexes on fields like `status` and `createdAt` that are often queried. For changes like updating many garments I would use database transactions. For reading data like in dashboards I would use a read replica or a cache like Redis. This reduces the load on the database.

## 2.

The current `GET /api/orders/:id` endpoint returns either an `Order` or an error object, both with an HTTP 200 status. This is not ideal because it breaks the HTTP rules. Clients cannot easily tell if the request was successful or not without checking the response body. In a real-world system I would use the HTTP status codes. If an order is not found I would return a `404 Not Found` status with an error message. For IDs I would return a `400 Bad Request` status. In NestJS this can be done by throwing exceptions like `NotFoundException`. I would also make sure all error responses have a format like `{ statusCode, message, error }` so clients can handle errors easily. A global exception filter in NestJS can help implement this

## 3.

The current code in `App.tsx` uses a useEffect`hook with a`fetch`call to load data. This works for a list but does not scale well. As the dashboard gets more complex with filters, pagination and multiple endpoints this approach leads to repeated code, inconsistent loading and error states and no caching. I would change this in two ways. First I would move all API calls to a layer, like a`services/api.ts`file or custom hooks like`useOrders(filters)`. This way components do not have to handle fetching data. Second I would use a data-fetching library like React Query. It handles caching refetching data in the background, loading and error states and pagination automatically. For example of filtering data on the client-side after fetching everything I would pass filter parameters to the API and let it return only the matching orders. This keeps the frontend simple and efficient.

## 4.

The current `Order` and `Garment` types are basic. Lack many real-world fields and edge cases. For `Order` there should be a `customerId` `totalPrice` `billingStatus` `expectedReadyAt` and `deliveredAt` timestamps and concepts like packages and discounts. For `Garment` there should be `quantity` `specialInstructions` `price` and a history of status changes. Edge cases like lost or damaged garments and partially delivered orders are not handled. I would improve the model by adding a `statusHistory` array for garments separating billing into its entity and adding a derived `orderStatus` field that summarizes the overall order state based on its garments.

## 5.

AI-generated code can have risks in a backend system. A common issue is code that looks correct but has bugs. For example a `findOne` method might work for cases but fail with certain IDs. In this codebase the mock data and service methods are simple. In more complex areas like billing and status transitions AI-generated code can introduce silent errors. Other risks include missing error handling and input validation. My approach before deploying code is to test it especially edge cases like empty arrays and invalid IDs. I also add TypeScript mode and lint rules to catch type issues, write unit tests for every service method and do a thorough code review focusing on potential errors.

## 6.

The current REST architecture requires the client to poll for updates, which's not ideal for a live garment board. For real-time updates I would use Server-Sent Events (SSE) for a first version. NestJS supports SSE natively. It works over HTTP without extra infrastructure. The frontend would open an `EventSource` connection. Update the board reactively. For a scalable solution WebSockets allow bidirectional communication and support more complex scenarios. However WebSockets require operational complexity like sticky sessions or a message broker in a multi-instance deployment. For QDCs use case SSE is a starting point, with WebSockets, as an upgrade path when needed.
