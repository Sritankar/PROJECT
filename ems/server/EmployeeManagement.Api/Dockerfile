FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base
WORKDIR /app

FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY EmployeeManagement.Api.csproj ./
RUN dotnet restore EmployeeManagement.Api.csproj
COPY . .
RUN dotnet publish EmployeeManagement.Api.csproj -c Release -o /app/publish

FROM base AS final
WORKDIR /app
COPY --from=build /app/publish .
EXPOSE 5080
ENTRYPOINT ["dotnet", "EmployeeManagement.Api.dll"]

