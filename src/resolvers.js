import catalogAPI from "./catalogAPI.js";

export const resolvers = {
  Query: {
    products: () => catalogAPI.getProducts(),

    product: (_, { id }) => catalogAPI.getProductById(id),

    searchProducts: async (_, { name, category }) => {
      const products = await catalogAPI.getProducts();

      return products.filter((p) => {
        let match = true;
        if (name) match = match && p.name.toLowerCase().includes(name.toLowerCase());
        if (category) match = match && p.category === category;
        return match;
      });
    },
  },

  Mutation: {
    addProduct: (_, { input }) => catalogAPI.addProduct(input),

    updateProduct: (_, { id, input }) => catalogAPI.updateProduct(id, input),

    deleteProduct: async (_, { id }) => {
      await catalogAPI.deleteProduct(id);
      return `Product ${id} deleted successfully`;
    },
  },
};
