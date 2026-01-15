"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepository = void 0;
const fs = __importStar(require("fs"));
const path_1 = __importDefault(require("path"));
const User_1 = require("./User");
class UserRepository {
    constructor(filePath) {
        this.users = [];
        this.nextId = 1;
        this.filePath = path_1.default.resolve(filePath);
        this.loadData();
    }
    loadData() {
        try {
            if (fs.existsSync(this.filePath)) {
                const data = fs.readFileSync(this.filePath, 'utf8');
                this.users = JSON.parse(data);
                // Find the highest ID to determine the next ID
                if (this.users.length > 0) {
                    const maxId = Math.max(...this.users.map(user => parseInt(user.id)));
                    this.nextId = maxId + 1;
                }
            }
        }
        catch (error) {
            console.error('Error loading user data:', error);
        }
    }
    saveData() {
        try {
            fs.writeFileSync(this.filePath, JSON.stringify(this.users, null, 2));
        }
        catch (error) {
            console.error('Error saving user data:', error);
        }
    }
    addUser(email, password) {
        const id = this.nextId.toString();
        this.nextId++;
        const user = new User_1.User(id, email, password);
        const userData = {
            id: user.id,
            email: user.getEmail(),
            password: user.getPassword()
        };
        this.users.push(userData);
        this.saveData();
        return user;
    }
    getUserById(id) {
        const userData = this.users.find(user => user.id === id);
        if (!userData) {
            return null;
        }
        return new User_1.User(userData.id, userData.email, userData.password);
    }
    getAllUsers() {
        return this.users.map(userData => new User_1.User(userData.id, userData.email, userData.password));
    }
}
exports.UserRepository = UserRepository;
