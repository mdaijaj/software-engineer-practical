var merge = function(nums1, m, nums2, n) {
    let i = m - 1;         // end of nums1's initial portion
    let j = n - 1;         // end of nums2
    let k = m + n - 1;     // end of nums1

    while (j >= 0) {       // only need to place nums2 elements
        if (i >= 0 && nums1[i] > nums2[j]) {
            nums1[k] = nums1[i];
            i--;
        } else {
            nums1[k] = nums2[j];
            j--;
        }
        k--;
    }
};

let arr1=[1,2,3,0,0,0];
let arr2=[2,5,6];
merge(arr1, 3, arr2, 3);
console.log(arr1);
