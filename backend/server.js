const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Database Connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root', // Update with your MySQL password if needed
    database: 'pajama',
    port: 3306
});

db.connect(err => {
    if (err) {
        console.error('Database connection failed:', err);
    } else {
        console.log('Connected to MySQL database');

        // Create Inquiry Table if not exists
        const createInquiryTable = `
            CREATE TABLE IF NOT EXISTS tb_inquiry (
                id INT AUTO_INCREMENT PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                content TEXT NOT NULL,
                category VARCHAR(100) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `;
        db.query(createInquiryTable, (err, result) => {
            if (err) console.error('Error creating inquiry table:', err);
            else console.log('Inquiry table ready');
        });

        // Create Product Table
        const createProductTable = `
            CREATE TABLE IF NOT EXISTS tb_product (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                price INT NOT NULL,
                image TEXT NOT NULL,
                description TEXT,
                category VARCHAR(50)
            )
        `;
        db.query(createProductTable, (err) => {
            if (err) console.error('Error creating product table:', err);
            else {
                console.log('Product table ready');
                // Seed Products if empty
                db.query('SELECT COUNT(*) AS count FROM tb_product', (err, results) => {
                    if (!err && results[0].count === 0) {
                        const products = [
                            { name: "체리블라썸 스트라이프 파자마", price: 52500, image: "https://oggitt.com/web/product/medium/202502/8316466700642760d5e8a17b1912b987.jpg", description: "봄날의 벚꽃을 닮은 화사한 핑크 스트라이프 파자마입니다. 부드러운 면 소재로 편안한 잠자리를 선사합니다.", category: "woman" },
                            { name: "미드나잇 블루 파자마", price: 59000, image: "https://search.pstatic.net/sunny/?src=https%3A%2F%2Fdown.humoruniv.com%2Fhwiparambbs%2Fdata%2Feditor%2Fpdswait%2Fe_s215c27003_953e68ac14b152fd7b9c65416232ccb810cba2d0.jpg&type=a340", description: "깊은 밤하늘을 연상시키는 네이비 컬러의 클래식한 파자마입니다.", category: "man" },
                            { name: "올리브 그린 체크 파자마", price: 62000, image: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMzAyMTVfOTEg%2FMDAxNjc2NDYxNjQzMzgz.T7af3A-teouRNZtNXPm33uD5jLcqa09ot6DLIKY1U-4g.ilJl-iuyRycE1-QAzfRPCIMHkaRiYi8cBjwCxE6fEcMg.JPEG.ljo9943%2F%25C4%25B8%25C3%25B322.JPG&type=a340", description: "차분한 올리브 그린 컬러에 체크 패턴이 더해져 감성적인 분위기를 연출합니다.", category: "woman" },
                            { name: "코지 베어 수면 잠옷", price: 45000, image: "https://search.pstatic.net/common/?src=https%3A%2F%2Fshopping-phinf.pstatic.net%2Fmain_8350486%2F83504861339.4.jpg&type=f372_372", description: "귀여운 곰돌이 자수가 포인트인 극세사 수면 잠옷입니다. 겨울철 필수 아이템!", category: "kids" },
                            { name: "실크 터치 사틴 파자마", price: 89000, image: "https://search.pstatic.net/common/?src=http%3A%2F%2Fshop1.phinf.naver.net%2F20230511_233%2F1683814726160MD27z_JPEG%2F7736973981441183_1378715004.jpg&type=a340", description: "고급스러운 광택과 부드러운 촉감의 사틴 소재 파자마입니다. 특별한 날을 위해 준비하세요.", category: "woman" },
                            { name: "모던 그레이 라운지웨어", price: 55000, image: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNDExMTNfMiAg%2FMDAxNzMxNDg0Mjc5MTkx.Q2wtyExP23jWRB4iRE3WAJ-KYb_WKFpHsHwspyd5tqUg.TMkXzsFvjkZ1TSPlU2GgVBYa_xNZPK9rTzvRpwBzpV8g.JPEG%2F1110_%252818%2529.jpg&type=a340", description: "집안에서도 스타일리시하게! 편안함과 디자인을 모두 잡은 라운지웨어 세트입니다.", category: "man" },
                            { name: "레몬 옐로우 프릴 파자마", price: 68000, image: "https://search.pstatic.net/common/?src=http%3A%2F%2Fshopping.phinf.naver.net%2Fmain_3450393%2F34503930810.20220906095049.jpg&type=a340", description: "상큼한 레몬 컬러에 프릴 디테일이 사랑스러운 파자마입니다.", category: "woman" },
                            { name: "클래식 타탄 체크 커플 파자마", price: 120000, image: "https://search.pstatic.net/common/?src=http%3A%2F%2Fshop1.phinf.naver.net%2F20240108_183%2F1704704964249iAGbJ_JPEG%2F19713458271846896_657677295.jpg&type=a340", description: "크리스마스 시즌에 딱 어울리는 레드 타탄 체크 파자마 세트입니다.", category: "couple" },
                            { name: "차콜 블랙 코튼 파자마", price: 49000, image: "https://search.pstatic.net/sunny/?src=https%3A%2F%2Fi.pinimg.com%2Foriginals%2F6a%2Fc2%2F5e%2F6ac25e434f14a6af339e3361289979cb.jpg&type=a340", description: "심플하고 베이직한 디자인의 차콜 블랙 파자마입니다. 데일리 아이템으로 추천합니다.", category: "man" },
                            { name: "네이비 스트라이프 셔츠형 잠옷", price: 63000, image: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNDAzMTFfMTcg%2FMDAxNzEwMTUzNjc0NzU3.TZgcdPnnJPuw6ZQFKL24ORIJCFQBZOL7tqyZRQ9GM-Ag.MHoopFwcLvNg8SMX4rXRs9iAjjW4zOX7NuW5rmX-6aog.JPEG%2F6-1.jpg&type=a340", description: "깔끔한 셔츠형 디자인으로 단정하면서도 편안한 느낌을 줍니다.", category: "man" },
                            { name: "레인보우 유니콘 파자마", price: 42000, image: "https://search.pstatic.net/common/?src=http%3A%2F%2Fshop1.phinf.naver.net%2F20230327_216%2F1679881751627wXO9X_JPEG%2F81017586421224370_738785677.jpg&type=a340", description: "아이들이 좋아하는 유니콘과 무지개 패턴이 가득한 꿈같은 파자마입니다.", category: "kids" },
                            { name: "다이노소어 탐험대 잠옷", price: 42000, image: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAxODExMDVfMTM0%2FMDAxNTQxMzk1NTAwNTYy.uxxCoX1Y_n8FB8W5KbohKYnxN2a2lWSwDU3bFsQw_Rkg.NxIrHUQQCWK9oARkgzI8WbprqkyZIfHIvfcREXYHCdQg.JPEG.umtaengmall%2FScreenshot_20181104-130531.jpg&type=a340", description: "공룡을 좋아하는 아이들을 위한 최고의 선물! 티라노사우루스가 그려져 있어요.", category: "kids" },
                            { name: "병아리 삐약이 수면조끼", price: 29000, image: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAxNzA5MDdfNzcg%2FMDAxNTA0Nzc2ODU3NDEy.N62U_Rto-nTYFKx7CXPW6ssFZgg5Q-kPs1uQjYfMPUQg.4qryaWXXeHnTJJbMuM1PNg7V0RH-a0rM1kPQHXH5IVgg.JPEG.atree2014%2FKakaoTalk_20170907_124119681.jpg&type=a340", description: "입고 벗기 편한 수면 조끼입니다. 배앓이 방지에 좋아요.", category: "kids" },
                            { name: "허니문 화이트 실크 커플잠옷", price: 150000, image: "https://search.pstatic.net/common/?src=http%3A%2F%2Fshopping.phinf.naver.net%2Fmain_5194666%2F51946662004.9.20241216071242.jpg&type=a340", description: "신혼부부를 위한 로맨틱한 화이트 실크 파자마 세트입니다.", category: "couple" },
                            { name: "모던 그리드 체크 커플웨어", price: 110000, image: "https://search.pstatic.net/common/?src=http%3A%2F%2Fshop1.phinf.naver.net%2F20240108_127%2F1704707471714ATX6D_JPEG%2F20345757321983106_1230612435.jpg&type=a340", description: "세련된 그리드 체크 패턴으로 모던한 커플룩을 완성해보세요.", category: "couple" }
                        ];
                        const values = products.map(p => [p.name, p.price, p.image, p.description, p.category]);
                        db.query('INSERT INTO tb_product (name, price, image, description, category) VALUES ?', [values], (err) => {
                            if (err) console.error('Error seeding products:', err);
                            else console.log('Products seeded successfully');
                        });
                    }
                });
            }
        });

        // Create Order Table
        const createOrderTable = `
            CREATE TABLE IF NOT EXISTS tb_order (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_email VARCHAR(255),
                total_amount INT NOT NULL,
                address VARCHAR(255) NOT NULL,
                phone VARCHAR(50) NOT NULL,
                status VARCHAR(50) DEFAULT 'pending',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `;
        db.query(createOrderTable, (err) => {
            if (err) console.error('Error creating order table:', err);
            else console.log('Order table ready');
        });

        // Create Order Item Table
        const createOrderItemTable = `
            CREATE TABLE IF NOT EXISTS tb_order_item (
                id INT AUTO_INCREMENT PRIMARY KEY,
                order_id INT NOT NULL,
                product_id INT NOT NULL,
                quantity INT NOT NULL,
                price INT NOT NULL,
                FOREIGN KEY (order_id) REFERENCES tb_order(id),
                FOREIGN KEY (product_id) REFERENCES tb_product(id)
            )
        `;
        db.query(createOrderItemTable, (err) => {
            if (err) console.error('Error creating order item table:', err);
            else console.log('Order item table ready');
        });

    }
});

// Login Endpoint
app.post('/api/pajamas/login', (req, res) => {
    const { email, password } = req.body;
    const query = 'SELECT * FROM tb_user WHERE email = ? AND password = ?';

    db.query(query, [email, password], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ success: false, message: 'Server error' });
        }

        if (results.length > 0) {
            const user = results[0];
            const { password, ...userInfo } = user;
            res.json({ success: true, user: userInfo });
        } else {
            res.json({ success: false, message: 'Invalid credentials' });
        }
    });
});

// Register Endpoint
app.post('/api/pajamas/register', (req, res) => {
    const { email, password, name } = req.body;

    // Check if user exists
    db.query('SELECT * FROM tb_user WHERE email = ?', [email], (err, results) => {
        if (err) return res.status(500).json({ success: false, message: 'Server error' });

        if (results.length > 0) {
            return res.json({ success: false, message: 'Email already exists' });
        }

        // Insert new user
        const query = 'INSERT INTO tb_user (email, password, name) VALUES (?, ?, ?)';
        db.query(query, [email, password, name], (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ success: false, message: 'Registration failed' });
            }
            res.json({ success: true, message: 'Registration successful' });
        });
    });
});

// Get Users Endpoint (as requested)
app.get('/api/pajamas/users', (req, res) => {
    db.query('SELECT * FROM tb_user', (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ success: false, message: 'Server error' });
        }
        res.json(results);
    });
});

// Submit Inquiry Endpoint
app.post('/api/pajamas/inquiry', (req, res) => {
    const { title, content, category } = req.body;
    const query = 'INSERT INTO tb_inquiry (title, content, category) VALUES (?, ?, ?)';

    db.query(query, [title, content, category], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ success: false, message: 'Failed to submit inquiry' });
        }
        res.json({ success: true, message: 'Inquiry submitted successfully' });
    });
});

// Get Products Endpoint
app.get('/api/pajamas/products', (req, res) => {
    db.query('SELECT * FROM tb_product', (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ success: false, message: 'Server error' });
        }
        res.json(results);
    });
});

// Get Single Product Endpoint
app.get('/api/pajamas/products/:id', (req, res) => {
    const { id } = req.params;
    db.query('SELECT * FROM tb_product WHERE id = ?', [id], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ success: false, message: 'Server error' });
        }
        if (results.length > 0) {
            res.json(results[0]);
        } else {
            res.status(404).json({ success: false, message: 'Product not found' });
        }
    });
});

// Create Order Endpoint
app.post('/api/pajamas/orders', (req, res) => {
    const { user_email, total_amount, address, phone, items } = req.body;

    // Start transaction
    db.beginTransaction(err => {
        if (err) return res.status(500).json({ success: false, message: 'Transaction error' });

        const orderQuery = 'INSERT INTO tb_order (user_email, total_amount, address, phone) VALUES (?, ?, ?, ?)';
        db.query(orderQuery, [user_email || 'guest', total_amount, address, phone], (err, result) => {
            if (err) {
                return db.rollback(() => {
                    console.error(err);
                    res.status(500).json({ success: false, message: 'Failed to create order' });
                });
            }

            const orderId = result.insertId;
            const itemValues = items.map(item => [orderId, item.id, item.quantity, item.price]);
            const itemQuery = 'INSERT INTO tb_order_item (order_id, product_id, quantity, price) VALUES ?';

            db.query(itemQuery, [itemValues], (err) => {
                if (err) {
                    return db.rollback(() => {
                        console.error(err);
                        res.status(500).json({ success: false, message: 'Failed to create order items' });
                    });
                }

                db.commit(err => {
                    if (err) {
                        return db.rollback(() => {
                            console.error(err);
                            res.status(500).json({ success: false, message: 'Commit error' });
                        });
                    }
                    res.json({ success: true, message: 'Order created successfully', orderId });
                });
            });
        });
    });
});

const PORT = 8081;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
