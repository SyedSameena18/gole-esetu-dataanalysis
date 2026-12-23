
from decimal import Decimal, InvalidOperation


def _format_number(value):
    """Format a number using Gole Core-style decimal padding."""
    text = str(value).strip()

    if not text:
        raise ValueError("Number cannot be empty")

    try:
        number = Decimal(text)
    except InvalidOperation:
        raise ValueError("Invalid number")

    if not number.is_finite():
        raise ValueError("Number must be finite")

    negative = text.startswith("-")
    unsigned = text.lstrip("+-")

    if "." in unsigned:
        integer, fraction = unsigned.split(".", 1)

        if not integer:
            integer = "0"

        if len(integer) % 2:
            integer = "0" + integer

        if len(fraction) % 2:
            fraction += "0"

        formatted = integer + "." + fraction

    else:
        formatted = unsigned

        if len(formatted) % 2:
            formatted = "0" + formatted

    return ("-" if negative else "") + formatted


def toGole(value):
    """Return padded decimal text."""
    return _format_number(value)


def golePairs(value):
    """Return pairs of decimal digits."""
    formatted = toGole(value)
    unsigned = formatted.lstrip("-")

    parts = unsigned.split(".")
    pairs = []

    for part in parts:
        pairs.extend(
            part[i:i+2]
            for i in range(0, len(part), 2)
        )

    return pairs


def goleCount(value):
    """Return the number of Gole glyphs."""
    return len(golePairs(value))


def fromGole(value):
    """Convert padded Gole decimal text back to a number."""
    formatted = toGole(value)
    return Decimal(formatted)
