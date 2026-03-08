---
title: "二分查找"
difficulty: "简单"
date: "2025-03-09"
tags: ["搜索", "数组", "分治"]
category: "algorithms"
---

# 二分查找算法

## 算法简介

二分查找（Binary Search）是一种在**有序数组**中查找特定元素的高效搜索算法。

## 核心思想

通过不断将搜索区间减半来快速定位目标元素，每次比较都将搜索范围缩小一半。

## 时间复杂度

- **最优**：O(1) - 第一次就找到
- **平均**：O(log n)
- **最坏**：O(log n)
- **空间复杂度**：O(1)

## 算法实现

```javascript
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid; // 找到目标，返回索引
    } else if (arr[mid] < target) {
      left = mid + 1; // 目标在右半部分
    } else {
      right = mid - 1; // 目标在左半部分
    }
  }

  return -1; // 未找到
}
```

## 使用示例

```javascript
const sortedArray = [1, 3, 5, 7, 9, 11, 13, 15];
console.log(binarySearch(sortedArray, 7));  // 输出: 3
console.log(binarySearch(sortedArray, 10)); // 输出: -1
```

## 注意事项

1. **数组必须有序**：使用前确保数组已排序
2. **整数溢出**：计算中点时使用 `left + (right - left) / 2` 避免溢出
3. **边界条件**：注意 `left <= right` 的判断条件

## 变种问题

- 查找第一个等于目标值的位置
- 查找最后一个等于目标值的位置
- 查找第一个大于等于目标值的位置
- 在旋转有序数组中查找

## 总结

二分查找是面试中最常考的算法之一，掌握其思想和变体对于解决搜索类问题非常有帮助。
