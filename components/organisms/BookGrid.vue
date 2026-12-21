<script setup lang="ts">
import type { BookSummary } from '~/types'

withDefaults(defineProps<{ books: BookSummary[]; eagerCount?: number }>(), { eagerCount: 5 })
</script>

<template>
  <div class="book-grid">
    <BookCard v-for="(b, i) in books" :key="b.id" :book="b" :eager="i < eagerCount" />
  </div>
</template>
