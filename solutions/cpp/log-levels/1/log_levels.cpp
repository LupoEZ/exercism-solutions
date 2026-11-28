#include <string>

namespace log_line {
    std::string message(std::string line) {
        // return the message
        int index_whitespace = line.find(" ");
        return line.substr(index_whitespace + 1);
    }
    
    std::string log_level(std::string line) {
        // return the log level
        int index_last_bracket = line.find("]");
        return line.substr(1, index_last_bracket - 1);
    }
    
    std::string reformat(std::string line) {
        // return the reformatted message
        return message(line) + " (" + log_level(line) + ")";
    }
}  // namespace log_line
