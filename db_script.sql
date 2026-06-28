USE [master]
GO

IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = N'LibreriaOnlineDB')
BEGIN
    CREATE DATABASE [LibreriaOnlineDB]
END
GO

USE [LibreriaOnlineDB]
GO

IF OBJECT_ID(N'[__EFMigrationsHistory]') IS NULL
BEGIN
    CREATE TABLE [__EFMigrationsHistory] (
        [MigrationId] nvarchar(150) NOT NULL,
        [ProductVersion] nvarchar(32) NOT NULL,
        CONSTRAINT [PK___EFMigrationsHistory] PRIMARY KEY ([MigrationId])
    );
END;
GO

BEGIN TRANSACTION;
CREATE TABLE [Books] (
    [Id] int NOT NULL IDENTITY,
    [Title] nvarchar(max) NOT NULL,
    [Author] nvarchar(max) NOT NULL,
    [Category] nvarchar(max) NOT NULL,
    [Price] decimal(18,2) NOT NULL,
    [Stock] int NOT NULL,
    [ImageUrl] nvarchar(max) NOT NULL,
    [Description] nvarchar(max) NOT NULL,
    CONSTRAINT [PK_Books] PRIMARY KEY ([Id])
);

CREATE TABLE [Sales] (
    [Id] int NOT NULL IDENTITY,
    [InvoiceNumber] nvarchar(max) NOT NULL,
    [Date] datetime2 NOT NULL,
    [CustomerName] nvarchar(max) NOT NULL,
    [CustomerEmail] nvarchar(max) NOT NULL,
    [Subtotal] decimal(18,2) NOT NULL,
    [Tax] decimal(18,2) NOT NULL,
    [Total] decimal(18,2) NOT NULL,
    CONSTRAINT [PK_Sales] PRIMARY KEY ([Id])
);

CREATE TABLE [SaleDetails] (
    [Id] int NOT NULL IDENTITY,
    [SaleId] int NOT NULL,
    [BookId] int NOT NULL,
    [Quantity] int NOT NULL,
    [UnitPrice] decimal(18,2) NOT NULL,
    [Subtotal] decimal(18,2) NOT NULL,
    CONSTRAINT [PK_SaleDetails] PRIMARY KEY ([Id]),
    CONSTRAINT [FK_SaleDetails_Books_BookId] FOREIGN KEY ([BookId]) REFERENCES [Books] ([Id]) ON DELETE CASCADE,
    CONSTRAINT [FK_SaleDetails_Sales_SaleId] FOREIGN KEY ([SaleId]) REFERENCES [Sales] ([Id]) ON DELETE CASCADE
);

IF EXISTS (SELECT * FROM [sys].[identity_columns] WHERE [name] IN (N'Id', N'Author', N'Category', N'Description', N'ImageUrl', N'Price', N'Stock', N'Title') AND [object_id] = OBJECT_ID(N'[Books]'))
    SET IDENTITY_INSERT [Books] ON;
INSERT INTO [Books] ([Id], [Author], [Category], [Description], [ImageUrl], [Price], [Stock], [Title])
VALUES (1, N'Gabriel García Márquez', N'Realismo Mágico', N'Una de las obras más importantes de la literatura hispana.', N'https://picsum.photos/200/300?random=1', 25.5, 10, N'Cien años de soledad'),
(2, N'Miguel de Cervantes', N'Clásico', N'La obra cumbre de la lengua castellana.', N'https://picsum.photos/200/300?random=2', 30.0, 5, N'Don Quijote de la Mancha'),
(3, N'Antoine de Saint-Exupéry', N'Infantil', N'Un libro para niños que los adultos también deberían leer.', N'https://picsum.photos/200/300?random=3', 15.0, 20, N'El Principito'),
(4, N'George Orwell', N'Distopía', N'Una visión aterradora del futuro.', N'https://picsum.photos/200/300?random=4', 18.0, 15, N'1984'),
(5, N'Gabriel García Márquez', N'Realismo Mágico', N'Una historia sobre el honor y el destino.', N'https://picsum.photos/200/300?random=5', 12.0, 8, N'Crónica de una muerte anunciada'),
(6, N'Gabriel García Márquez', N'Romance', N'Una historia de amor que perdura décadas.', N'https://picsum.photos/200/300?random=6', 22.0, 12, N'El amor en los tiempos del cólera'),
(7, N'Julio Cortázar', N'Contemporánea', N'Una novela que se puede leer de varias formas.', N'https://picsum.photos/200/300?random=7', 20.0, 7, N'Rayuela'),
(8, N'Mario Vargas Llosa', N'Novela', N'Una crítica a la disciplina militar.', N'https://picsum.photos/200/300?random=8', 19.5, 9, N'La ciudad y los perros'),
(9, N'Juan Rulfo', N'Realismo Mágico', N'Una obra maestra de la literatura mexicana.', N'https://picsum.photos/200/300?random=9', 14.0, 11, N'Pedro Páramo'),
(10, N'Jorge Luis Borges', N'Cuento', N'Una colección de relatos laberínticos.', N'https://picsum.photos/200/300?random=10', 17.0, 13, N'Ficciones');
IF EXISTS (SELECT * FROM [sys].[identity_columns] WHERE [name] IN (N'Id', N'Author', N'Category', N'Description', N'ImageUrl', N'Price', N'Stock', N'Title') AND [object_id] = OBJECT_ID(N'[Books]'))
    SET IDENTITY_INSERT [Books] OFF;

CREATE INDEX [IX_SaleDetails_BookId] ON [SaleDetails] ([BookId]);

CREATE INDEX [IX_SaleDetails_SaleId] ON [SaleDetails] ([SaleId]);

INSERT INTO [__EFMigrationsHistory] ([MigrationId], [ProductVersion])
VALUES (N'20260628151516_InitialCreate', N'10.0.9');

COMMIT;
GO
