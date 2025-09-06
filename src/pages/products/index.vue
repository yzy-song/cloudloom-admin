<template>
  <v-container>
    <v-row>
      <v-col>
        <v-card>
          <v-card-title>
            产品管理
            <v-spacer />
            <v-btn color="primary" @click="openAddProduct">新增产品</v-btn>
          </v-card-title>
          <ProductTable
            :products="products"
            :loading="loading"
            @edit="editProduct"
            @delete="deleteProduct"
          />
        </v-card>
      </v-col>
    </v-row>
    <!-- 新增/编辑产品弹窗 -->
    <v-dialog v-model="dialog" max-width="600">
      <v-card>
        <v-card-title>{{ editingProduct ? '编辑产品' : '新增产品' }}</v-card-title>
        <v-card-text>
          <v-text-field v-model="form.title" label="产品名称" required />
          <v-text-field v-model="form.subcategoryId" label="子分类ID" type="number" />
          <v-text-field v-model="form.price" label="价格" type="number" required />
          <v-text-field v-model="form.stockQuantity" label="库存" type="number" required />

          <!-- 图片上传组件 -->
          <v-file-input
            label="上传产品图片 (支持批量)"
            multiple
            accept="image/*"
            prepend-icon="mdi-camera"
            show-size
            counter
            @update:model-value="handleFileUpload"
            :loading="uploading"
            class="mt-4"
          />

          <!-- 图片预览 -->
          <v-row v-if="form.images && form.images.length > 0" class="mt-2">
            <v-col v-for="(img, index) in form.images" :key="index" cols="4" sm="3">
              <v-card class="position-relative">
                <v-img :src="getImageUrl(img)" aspect-ratio="1" cover>
                  <template v-slot:placeholder>
                    <v-row class="fill-height ma-0" align="center" justify="center">
                      <v-progress-circular indeterminate color="grey-lighten-5"></v-progress-circular>
                    </v-row>
                  </template>
                </v-img>
                <v-btn
                  icon="mdi-close"
                  size="x-small"
                  color="red"
                  class="position-absolute top-0 right-0"
                  @click="removeImage(index)"
                ></v-btn>
              </v-card>
            </v-col>
          </v-row>

          <v-textarea v-model="form.description" label="描述" class="mt-4" />
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn text @click="closeDialog">取消</v-btn>
          <v-btn color="primary" @click="saveProduct" :loading="loading">保存</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import ProductTable from '@/components/ProductTable.vue'
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct as apiDeleteProduct,
  type Product,
} from '@/api/endpoints/product'
import { uploadFiles } from '@/api/endpoints/upload' // 引入正确的上传函数

const products = ref<Product[]>([])
const loading = ref(false)
const dialog = ref(false)
const editingProduct = ref<Product | null>(null)
const uploading = ref(false) // 图片上传状态

const getInitialFormState = (): Partial<Product> => ({
  title: '',
  subcategoryId: undefined,
  price: 0,
  stockQuantity: 0,
  images: [],
  description: '',
  dynasty: '',
  dynastyLabel: '',
  gender: 'female',
})

const form = ref<Partial<Product>>(getInitialFormState())

// **【修正1】** getImageUrl 函数现在拼接 '/uploads/' 和文件名
const getImageUrl = (path:string) => {
  return `${import.meta.env.VITE_BACKEND_URL}/uploads/${path}`;
};
// 假设数据库存的是 img-products/xxx.jpg
// getImageUrl('img-products/xxx.jpg') => https://api.cloudloom.yzysong.com/uploads/img-products/xxx.jpg

const fetchProducts = async () => {
  loading.value = true
  try {
    const response = await getProducts({ page: 1, limit: 20 })
    let productData = response;
    if (productData && 'data' in productData) {
      productData = (productData as any).data;
    }
    if (Array.isArray(productData)) {
      products.value = productData;
    } else {
      products.value = [];
    }
  } catch (error) {
    console.error("获取产品列表失败:", error);
  } finally {
    loading.value = false
  }
}

function openAddProduct() {
  editingProduct.value = null
  form.value = getInitialFormState()
  dialog.value = true
}

function editProduct(product: Product) {
  editingProduct.value = product
  form.value = { ...product } // 直接赋值，不再处理字符串
  dialog.value = true
}

async function handleFileUpload(files: File | File[]) {
  const fileArray = Array.isArray(files) ? files : [files];
  if (!fileArray || fileArray.length === 0) return;
  uploading.value = true;
  try {
    const response = await uploadFiles(fileArray, 'products'); // 这里明确传递 type
    // 后端返回的是 [{path: '...'}, {path: '...'}]
    // 我们需要提取出 path 字符串数组
    const newImageUrls = response.data.map(item => item.path);
    form.value.images = [...(form.value.images || []), ...newImageUrls];
  } catch (error) {
    console.error("图片上传失败:", error);
  } finally {
    uploading.value = false;
  }
}

function removeImage(index: number) {
  if (form.value.images) {
    form.value.images.splice(index, 1);
  }
}

async function saveProduct() {
  loading.value = true
  try {
    if (editingProduct.value) {
      await updateProduct(editingProduct.value.id, form.value)
    } else {
      await createProduct(form.value)
    }
    dialog.value = false
    await fetchProducts()
  } catch (error) {
    console.error("保存产品失败:", error);
  } finally {
    loading.value = false
  }
}

async function deleteProduct(product: Product) {
  loading.value = true
  try {
    await apiDeleteProduct(product.id)
    await fetchProducts()
  } catch (error) {
    console.error("删除产品失败:", error);
  } finally {
    loading.value = false
  }
}

function closeDialog() {
  dialog.value = false
}

onMounted(fetchProducts)
</script>

<style scoped>
.position-relative {
  position: relative;
}
.position-absolute {
  position: absolute;
}
.top-0 {
  top: 0;
}
.right-0 {
  right: 0;
}
</style>
