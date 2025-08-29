import express from "express"
import cors from "cors"
import pkg from "pg"

const { Pool } = pkg
const app = express()
app.use(cors())

/**
 * 数据库配置
 */
const pool = new Pool({
    user: "postgres",
    host: "116.198.235.66",
    database: "dcslxm",
    password: "wwg123456",
    port: 5432
})

/**
 * 首页统计
 */
app.get("/api/stats", async (req, res) => {
    try {
        const totalBatteries = await pool.query("SELECT COUNT(*) FROM battery_tags")
        const totalResidents = await pool.query("SELECT COUNT(DISTINCT resident_id) FROM battery_tags")
        const latest = await pool.query("SELECT MAX(updated_at) as latest FROM battery_tags")

        res.json({
            totalBatteries: totalBatteries.rows[0].count,
            totalResidents: totalResidents.rows[0].count,
            latest: latest.rows[0].latest
        })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

/**
 * 表格数据
 */
app.get("/api/battery_tags", async (req, res) => {
    try {
        const result = await pool.query(`
      SELECT r.name, r.building, r.unit, r.room,
             encode(b.tag_id, 'hex') AS tag_hex,
             b.count,
             b.updated_at
      FROM public.battery_tags b
      JOIN public.residents r
        ON b.resident_id = r.resident_id
      ORDER BY b.updated_at DESC
    `)
        res.json(result.rows)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

app.listen(5000, () => {
    console.log("✅ Server running at http://localhost:8091")
})
