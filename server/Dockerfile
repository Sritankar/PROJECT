# Build stage
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY ./EmployeeApi/ ./EmployeeApi/
RUN dotnet restore EmployeeApi/EmployeeApi.csproj
RUN dotnet publish EmployeeApi/EmployeeApi.csproj -c Release -o /app/publish

# Runtime stage
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS final
WORKDIR /app
COPY --from=build /app/publish .
ENV ASPNETCORE_URLS=http://+:8080
EXPOSE 8080
ENTRYPOINT ["dotnet","EmployeeApi.dll"]
