export function usersByCity(users, city) {
    return users.filter(user => user.city === city);
}

export function averageAge(users, city) {
    const filtered = city ? users.filter(u => u.city === city) : users;
    
    if (filtered.length === 0) {
        return NaN;
    }
    let totalAge = 0;

    for (const user of filtered) {
        totalAge += user.age;
    }
    
    return totalAge / filtered.length;
}

export function splitByAge(users, age) {
    const younger = users.filter(user => user.age < age);
    const older = users.filter(user => user.age >= age);
    return [younger, older];
}

export function oldestUser(users, city) {
    const filtered = city ? users.filter(u => u.city === city) : users;
    
    if (filtered.length === 0) {
        throw new Error('User not found'); 
    }
    let maxUser = filtered[0];
    for (const user of filtered) {
        if (user.age > maxUser.age) {
            maxUser = user;
        }
    }
    return maxUser;
}

export function findCity(users, name) {
    const user = users.find(u => u.name === name);
    if (!user) throw new Error('User not found');
    return user.city;
}

export function unique(users, property, city ) {
    if (users.length > 0 && !(property in users[0])) {
            throw new Error('Property not found');
        }

    const filtered = city ? users.filter(u => u.city === city) : users;
    const values = filtered.map(user => user[property]);
    return [...new Set(values)];
}
