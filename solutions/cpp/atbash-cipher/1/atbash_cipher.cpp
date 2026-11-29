#include "atbash_cipher.h"
#include <string>
#include <algorithm>
using namespace std;

namespace atbash_cipher {

    // TODO: add your solution here
    string encode(string word) {
        string encoded = "";
        int n_chars = 0;
        for (string::iterator it = word.begin(); it != word.end(); ++it) { 
            char c = (char)tolower(*it);
            int c_ascii = int(c);
            if (isalpha(c_ascii)) {
                char c_encoded = (char)(219 - c_ascii);
                encoded.append(1, c_encoded);
            } else if (isdigit(c)){
                encoded.append(1, c);
            } else {
                continue;
            }
            ++n_chars;
            if (n_chars % 5 == 0) encoded.append(1, ' ');
        }
        if (encoded.back() == ' ') encoded.pop_back();
        return encoded;
    }

    string decode(string word) {
        word = encode(word);
        word.erase(
            std::remove(word.begin(), word.end(), ' '),
            word.end()
        );
        return word;
    }

}  // namespace atbash_cipher
