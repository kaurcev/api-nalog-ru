const NalogService = require('../services/nalogService');
const { regions } = require('../constants/regions');

exports.search = async (req, res, next) => {
  try {
    const { companyName, region, page } = req.body;
    if (!companyName || !companyName.trim()) {
      return res.status(400).json({
        status: false,
        message: 'Необходимо указать наименование компании или ИНН'
      });
    }

    const data = await NalogService.searchCompanies(companyName.trim(), region, page);
    const rows = data.rows || [];
    const totalCount = rows.length > 0 && rows[0].tot ? Number(rows[0].tot) : rows.length;

    res.json({
      status: true,
      message: 'Данные успешно получены',
      total: totalCount,
      data: rows
    });
  } catch (error) {
    next(error);
  }
};

exports.getRegions = (req, res) => {
  res.json(regions);
};
