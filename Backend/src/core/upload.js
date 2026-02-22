const upload = require('./storage');

// Detta är bara en ren wrapper så att du kan importera "upload"
// från core/upload istället för core/storage
module.exports = upload;
