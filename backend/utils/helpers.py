import calendar
from datetime import date
from flask import jsonify

# Standard success response helper
def success(data=None, message="Success", status=200):

    response = {
        "success": True,
        "message": message
    }

    if data is not None:
        response["data"] = data

    return jsonify(response), status


# Standard error response helper
def error(message="Error", status=400):

    return jsonify({
        "success": False,
        "error": message
    }), status


# Get start and end dates for a given month
def get_month_range(year, month):

    start = date(year, month, 1)

    end = date(
        year,
        month,
        calendar.monthrange(year, month)[1]
    )

    return start, end


# Pagination helper for SQLAlchemy queries
def paginate(query, page, per_page):

    result = query.paginate(
        page=page,
        per_page=per_page,
        error_out=False
    )

    return {
        "items": result.items,
        "total": result.total,
        "page": result.page,
        "pages": result.pages,
        "per_page": result.per_page
    }
