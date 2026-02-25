// productApi.js
export async function getProductByCategory(category) {
    const res = await fetch(
      `https://dummyjson.com/products/category/${category}`
    );
    
    
    if (!res.ok) {
      throw new Error('Failed to fetch products');
    }
  
    return res.json();
  }


  export async function getProductDetails(id) {
    const res = await fetch(
      `https://dummyjson.com/products/${id}`
    );
    
    if (!res.ok) {
      throw new Error('Failed to fetch product details');
    }
  
    return res.json();
  }

  export async function getSearchResults(query) {
    const res = await fetch(`https://dummyjson.com/products/search?q=${query}`);
    
    if (!res.ok) {
      throw new Error('Failed to fetch search products');
    }
  
    return res.json();
  }