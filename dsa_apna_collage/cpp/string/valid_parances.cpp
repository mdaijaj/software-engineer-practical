#include <vector>
using namespace std;

class Solution {
public:
    bool isValid(string s) {
        vector<char> result;

        for (int i = 0; i < s.length(); i++) {
            if (s[i] == '(' || s[i] == '[' || s[i] == '{') {
                result.push_back(s[i]);
            } else {
                if (result.empty()) {
                    return false;
                }

                char lastCh = result.back();

                if ((lastCh == '[' && s[i] != ']') ||
                    (lastCh == '{' && s[i] != '}') ||
                    (lastCh == '(' && s[i] != ')')) {
                    return false;
                }

                result.pop_back();   
            }
        }

        return result.empty();  //result.length ==0 true
    }
};