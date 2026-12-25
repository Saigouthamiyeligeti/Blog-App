# Blog App – Backend

A backend application built using **ASP.NET Core Web API** and **Clean Architecture** principles.

## Project Overview

The Blog App backend provides the server-side functionality and API layer for the Blog application.

## Tech Stack

- C#
- ASP.NET Core Web API
- .NET
- Entity Framework Core
- SQL Database
- JWT Authentication

## Project Structure

```text
Blog-App/
│
├── CleanArchitecture.API/
│   ├── Controllers/
│   ├── Properties/
│   └── Program.cs
│
├── CleanArchitecture.Application/
│
├── CleanArchitecture.Domain/
│
├── CleanArchitecture.Infrastructure/
│
├── CleanArchitecture.sln
└── README.md
```

## Architecture

The application follows Clean Architecture:

- **API:** Handles HTTP requests and responses.
- **Application:** Contains application logic and use cases.
- **Domain:** Contains core entities and business rules.
- **Infrastructure:** Handles database access and external dependencies.

## Getting Started

### Prerequisites

- .NET SDK (compatible with the solution)
- Visual Studio or VS Code
- Configured database

### Setup

1. Clone the repository:

```bash
git clone -b backend https://github.com/Saigouthamiyeligeti/Blog-App.git
```

2. Navigate to the backend project directory.

3. Configure your database connection and JWT settings using local configuration or environment variables.

4. Restore dependencies:

```bash
dotnet restore
```

5. Build the solution:

```bash
dotnet build
```

6. Run the API:

```bash
dotnet run --project CleanArchitecture.API
```

## Security

- Keep database credentials and JWT signing keys out of source control.
- Use environment variables or .NET User Secrets for sensitive configuration.

## Author

Saigouthami
