## Lab 5.2 

### 1. What change did I want to make?

I wanted to improve how my application handles data received from the backend. Previously, I used useEffect and useState to fetch and store data on the frontend. I decided to refactor the useEmployees and useOrganization hooks to make data fetching and updating easier to manage. I also wanted to reduce unnecessary API requests without changing the existing backend.

### 2. What tools did I use?

I used TanStack Query to manage server data in my React application. I added QueryClientProvider to the application and used useQuery to retrieve departments and organization roles. I also used useMutation to handle POST requests and setQueryData to update the cached data after a successful request. I kept Clerk authentication and the existing services and repositories.

### 3. How does this change affect the user experience?

This change improves the user experience by allowing the application to reuse previously loaded data. Users can navigate between pages without always having to wait for another request to finish. The cached data remains fresh for 60 seconds. When a logged-in user adds a new employee or organization role, the corresponding list is updated without requiring a page refresh.

### 4. How does this change affect my understanding of the application?

This lab helped me understand the difference between local component state and server state. Before this change, I was managing both manually using React hooks. TanStack Query showed me that server data can be managed separately, including caching, requests, and updates. I also learned that an external library can improve an existing application without requiring major changes to its architecture.