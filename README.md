# GraphQL Catalog Service

Project ini adalah contoh implementasi **GraphQL microservice** untuk katalog produk dengan backend dummy REST API.  
Client bisa melakukan query dan mutation produk melalui GraphQL.  

## - Fitur

- Query semua produk (`products`)
- Query produk berdasarkan ID (`product(id: ID!)`)
- Query pencarian produk (`searchProducts(name, category)`)
- Mutation untuk:
  - Menambah produk (`addProduct`)
  - Mengupdate produk (`updateProduct`)
  - Menghapus produk (`deleteProduct`)

## - Struktur Folder

graphql-catalog-service/
├─ catalogAPI.js # Module untuk memanggil REST API
├─ schema.js # GraphQL typeDefs
├─ resolvers.js # GraphQL resolvers
├─ index.js # GraphQL server (Apollo + Express)
├─ restServer.js # Dummy REST API server
├─ package.json
└─ README.md


---

## - Setup & Run

1. Clone repository:

```bash
node version v20.17.0
git clone <GITHUB_REPO_URL>
cd graphql-catalog-service


Install dependencies:

npm install


Jalankan REST API dummy:

node restServer.js


Jalankan GraphQL server:

npm run dev


GraphQL server akan berjalan di: http://localhost:4000/graphql
REST API dummy berjalan di: http://localhost:4001

- Contoh Query & Mutation

Query semua produk:

query {
  products {
    id
    name
    category
    price
    stock
  }
}


Mutation tambah produk:

mutation {
  addProduct(input: {
    name: "Produk Baru",
    category: "Elektronik",
    price: 250000,
    stock: 10
  }) {
    id
    name
    category
  }
}

query {
  searchProducts(name: "Produk Baru", category: "Elektronik") {
    id
    name
  }
}

mutation {
  deleteProduct(id: "1")
}

