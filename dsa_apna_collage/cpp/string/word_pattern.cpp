class Solution {
public:
    bool wordPattern(string pattern, string s) {
        vector<string> words;
        string word;
        stringstream ss(s);

        while (ss >> word) {  //split  in string to array
            cout<<word;
            words.push_back(word);
        }

        if (pattern.size() != words.size()) {
            return false;
        }

        unordered_map<char, string> pToW;
        unordered_map<string, char> wToP;

        for (int i = 0; i < pattern.size(); i++) {
            char ch = pattern[i];
            string w = words[i];

            if (pToW.count(ch) && pToW[ch] != w) {
                return false;
            }

            if (wToP.count(w) && wToP[w] != ch) {
                return false;
            }

            pToW[ch] = w;
            wToP[w] = ch;
        }

        return true;
    }
};