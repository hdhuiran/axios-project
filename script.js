// async function getProductsWithAxios() {
//   const container = document.getElementById("product-container");
//   container.innerHTML = `<p>正在加载中...</p>`; // 加上加载提示
//   try {
//     const response = await axios.get("https://dummyjson.com/products", {
//       headers: {
//         Authorization: "Bearer a-very-secret-api-key",
//         "Custom-Header": "hello-from-axios",
//       },
//     });

//     // 注意看这里！Axios 把最终的数据直接放在了 response.data 里
//     const products = response.data.products;

//     container.innerHTML = "";

//     console.log("用 Axios 获取到的数据:", products);

//     // const container = document.getElementById("product-container");

//     products.forEach((product) => {
//       const productDiv = document.createElement("div");
//       productDiv.innerHTML = `<h3>${product.title}</h3><p>价格: $${product.price}</p>`;
//       container.appendChild(productDiv);
//     });
//   } catch (error) {
//     console.error("用 Axios 请求失败:", error);
//     // 3. 现在 catch 块也可以直接使用 container 了
//     container.innerHTML = `<p style="color: red;">商品加载失败，请稍后再试。</p>`;
//   }
// }

// getProductsWithAxios();

// 1. 创建一个 Axios 实例，并进行预先配置
// const api = axios.create({
//   baseURL: "https://dummyjson.com", // 设置基础 URL
//   timeout: 5000, // 设置超时时间为 5 秒
//   headers: {
//     Authorization: "Bearer a-very-secret-api-key",
//     "Custom-Header": "hello-from-axios-instance",
//   },
// });

// async function getProductsWithAxios() {
//   const container = document.getElementById("product-container");
//   container.innerHTML = `<p>正在加载中...</p>`;

//   try {
//     // 2. 使用我们创建的实例来发送请求，URL 只需要写路径部分
//     const response = await api.get("/products");

//     const products = response.data.products;

//     container.innerHTML = "";

//     products.forEach((product) => {
//       const productDiv = document.createElement("div");
//       productDiv.innerHTML = `<h3>${product.title}</h3><p>价格: $${product.price}</p>`;
//       container.appendChild(productDiv);
//     });
//   } catch (error) {
//     console.error("用 Axios 实例请求失败:", error);
//     container.innerHTML = `<p style="color: red;">商品加载失败，请稍后再试。</p>`;
//   }
// }

// getProductsWithAxios();

// 1. 创建 Axios 实例 (我们的 VIP 账户)
const api = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 5000,
});

// 2. 设置“入口保安”（请求拦截器）
api.interceptors.request.use(
  (config) => {
    // 在请求发出去之前，我们可以在这里做一些事
    console.log("请求拦截器：请求马上就要发出去了！");
    // 比如，我们可以在这里统一添加身份验证的 header
    config.headers["Authorization"] = "Bearer a-very-secret-api-key";
    return config; // 修改完配置后，一定要把它“放行”
  },
  (error) => {
    // 如果请求在发送前就出错了，会在这里处理
    return Promise.reject(error);
  }
);

// 3. 设置“出口保安”（响应拦截器）
api.interceptors.response.use(
  (response) => {
    // 在 then 之前，我们可以在这里对响应数据做一些事
    console.log("响应拦截器：成功收到服务器的回复了！");
    // 我们可以直接返回我们最需要的数据部分，让调用更简洁
    return response.data; // 直接返回 data，这样 .then 里就不用再写 .data 了
  },
  (error) => {
    // 如果服务器返回了任何错误，都会先在这里被捕获
    console.error("响应拦截器：请求失败！", error.message);
    // 我们可以在这里做一个统一的错误提示
    const container = document.getElementById("product-container");
    container.innerHTML = `<p style="color: red;">出错了：${error.message}</p>`;
    return Promise.reject(error); // 一定要把错误继续抛出去，让 .catch 也能捕获到
  }
);

async function getProductsWithAxios() {
  const container = document.getElementById("product-container");
  container.innerHTML = `<p>正在加载中...</p>`;

  try {
    // 4. 使用配置了拦截器的实例来发送请求
    // 注意看：我们现在直接就能拿到 data 对象了！
    const data = await api.get("/products");

    const products = data.products;

    container.innerHTML = "";

    products.forEach((product) => {
      const productDiv = document.createElement("div");
      productDiv.innerHTML = `<h3>${product.title}</h3><p>价格: $${product.price}</p>`;
      container.appendChild(productDiv);
    });
  } catch (error) {
    // 这里的 catch 仍然会捕获到错误，因为拦截器把错误继续抛出来了
    console.error("最终的 Catch 捕获到错误:", error.message);
  }
}

getProductsWithAxios();
