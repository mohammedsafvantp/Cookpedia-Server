const Testimonials = require('../Models/TestimonialModel')

exports.addTestimonialController = async (req, res) => {
    console.log("Inside addTestimonialController");
    const { name, email, message, status } = req.body

    try {
        const result = new Testimonials({ name, email, message, status })
        await result.save()
        res.status(200).json(result)


    }
    catch (err) {
        res.status(401).json(err)
    }
}

exports.updateStatusController = async (req, res) => {
    console.log("Inside updateStatusController");
    const { id } = req.params
    const { status } = req.query

    try {
        const existingFeedback = await Testimonials.findById({ _id: id })
        existingFeedback.status = status
        await existingFeedback.save()
        res.status(200).json(existingFeedback)

    }
    catch (err) {
        res.status(400).json(err)
    }

}

exports.getApprovedTestimonialController = async (req, res) => {
    console.log("Inside getApprovedTestimonialController");

    try {
        const result = await Testimonials.find({ status: "Approved" })
        res.status(200).json(result)


    } catch (err) {
        res.status(400).json(err)
    }

}