//using Apartment;
//using Apartment.Repositories;

//var builder = WebApplication.CreateBuilder(args);

//// Add services to the container.

//builder.Services.AddControllers();
//// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
//builder.Services.AddEndpointsApiExplorer();
//builder.Services.AddHttpClient(); 
//builder.Services.AddScoped<IApartmentService, ApartmentService>();
//builder.Services.AddScoped<IApartmentRepositories, ApartmentRepository>();
//builder.Services.AddHttpClient();
//builder.Services.AddSwaggerGen();
//var app = builder.Build();


//builder.Services.AddCors(options =>
//{
//    options.AddDefaultPolicy(policy =>
//    {
//        policy.WithOrigins("http://localhost:60065/") // כתובת Angular
//              .AllowAnyHeader()
//              .AllowAnyMethod();
//    });
//});

//app.UseCors(); // חשוב שזה יבוא לפני app.UseAuthorization






//// Configure the HTTP request pipeline.
//if (app.Environment.IsDevelopment())
//{
//    app.UseSwagger();
//    app.UseSwaggerUI();
//}

//app.UseHttpsRedirection();

//app.UseAuthorization();

//app.MapControllers();



//app.Run();
////builder.Services.AddCors(options =>
////{
////    options.AddPolicy("AllowAll", builder =>
////    {
////        builder.AllowAnyOrigin()
////               .AllowAnyMethod()
////               .AllowAnyHeader();
////    });
////});

//////var app = builder.Build();

////app.UseCors("AllowAll"); // אחרי app.UseRouting() ולפני app.UseAuthorization()



using Apartment.Repositories;
using Apartment;

var builder = WebApplication.CreateBuilder(args);

// הוספת שירותים
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddHttpClient();
builder.Services.AddScoped<IApartmentService, ApartmentService>();
builder.Services.AddScoped<IApartmentRepositories, ApartmentRepository>();
builder.Services.AddSwaggerGen();

// ✅ הגדרת CORS - לפני ה-Build!
//builder.Services.AddCors(options =>
//{
//    options.AddDefaultPolicy(policy =>
//    {
//        policy.WithOrigins("http://localhost:4200", "http://localhost:4300", "http://localhost:5000") // Angular
//      .AllowAnyHeader()
//              .AllowAnyMethod();
//    });
//});
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});


// ✅ רק עכשיו בונים את האפליקציה
var app = builder.Build();

// שימוש ב-CORS
app.UseCors();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseAuthorization();
app.MapControllers();

app.Run();
