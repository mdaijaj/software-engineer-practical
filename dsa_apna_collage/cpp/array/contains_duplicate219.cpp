// brute force: O(n^2)
class Solution {
public:
    bool containsNearbyDuplicate(vector<int>& arr, int k) {
        for(int i=0; i < arr.size(); i++) {
            for (int j = i + 1; j < arr.size(); j++) {
                if(arr[i] == arr[j] && abs(j - i) <= k){
                    return true;
                };
            };
        }
        return false;
    };
};  



// optimize:  0(n)
class Solution {
public:
    bool containsNearbyDuplicate(vector<int>& arr, int k) {
        unordered_map<int, int> mp;
        for (int i=0; i<arr.size(); i++){
            if(mp.find(arr[i]) != mp.end()){
                if(i - mp[arr[i]] <=k){
                    return true;
                }
            }
            mp[arr[i]]=i;
        }
        return false;
    };